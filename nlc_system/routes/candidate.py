import os
import json
from flask import Blueprint, render_template, request, jsonify, send_from_directory, current_app, session
from nlc_system.models import db, ReferenceLetter, AppraisalRecord, VerificationLog, User
from nlc_system.routes.auth import login_required
from nlc_system.nlp_engine import NLPAppraisalProcessor
from nlc_system.verification import SecurityVerificationEngine
from nlc_system.pdf_generator import PDFReferenceGenerator

candidate_bp = Blueprint('candidate', __name__)

@candidate_bp.route('/candidate-portal')
@login_required(role='CANDIDATE')
def candidate_portal():
    """Renders Candidate Data & Reference Tracking Portal."""
    user_email = session.get('email')
    user_name = session.get('username')

    # Candidate specific references or all references if admin/demo mode
    if user_email:
        appraisals = AppraisalRecord.query.filter(AppraisalRecord.candidate_email.ilike(user_email)).all()
        appraisal_ids = [a.id for a in appraisals]
        
        # Get references matching candidate's appraisal records or email/name
        references = ReferenceLetter.query.filter(
            (ReferenceLetter.appraisal_id.in_(appraisal_ids)) |
            (ReferenceLetter.candidate_name.ilike(f"%{user_name}%"))
        ).order_by(ReferenceLetter.issued_at.desc()).all() if appraisal_ids else []
        
        if not references:
            # Fallback for demonstration visibility
            references = ReferenceLetter.query.order_by(ReferenceLetter.issued_at.desc()).all()
            appraisals = AppraisalRecord.query.order_by(AppraisalRecord.created_at.desc()).all()
    else:
        references = ReferenceLetter.query.order_by(ReferenceLetter.issued_at.desc()).all()
        appraisals = AppraisalRecord.query.order_by(AppraisalRecord.created_at.desc()).all()

    ref_ids = [r.reference_id for r in references]
    verification_logs = VerificationLog.query.filter(VerificationLog.reference_id.in_(ref_ids)).order_by(VerificationLog.timestamp.desc()).all() if ref_ids else []

    return render_template(
        'candidate_portal.html',
        references=[r.to_dict() for r in references],
        appraisals=[a.to_dict() for a in appraisals],
        verification_logs=[v.to_dict() for v in verification_logs]
    )

@candidate_bp.route('/api/candidate/apply-reference', methods=['POST'])
@login_required(role='CANDIDATE')
def apply_for_reference():
    """
    Form action allowing candidate to apply for reference letter generation.
    Processes candidate appraisal record into a factual objective reference letter.
    """
    data = request.json or request.form.to_dict() or {}
    user_email = session.get('email') or data.get('candidate_email')
    target_employer = data.get('target_employer', '').strip() or 'Prospective Employer / Recruiter'
    purpose = data.get('purpose', '').strip() or 'Employment Verification Application'

    if not user_email:
        return jsonify({'success': False, 'message': 'Candidate email is required.'}), 400

    # Find candidate appraisal record
    appraisal = AppraisalRecord.query.filter(
        AppraisalRecord.candidate_email.ilike(user_email)
    ).order_by(AppraisalRecord.created_at.desc()).first()

    if not appraisal:
        # Fallback: search by user session username or first available appraisal for demo
        user_id = session.get('user_id')
        user = User.query.get(user_id) if user_id else None
        if user and user.username:
            clean_name = user.username.replace('_', ' ')
            appraisal = AppraisalRecord.query.filter(
                AppraisalRecord.candidate_name.ilike(f"%{clean_name}%")
            ).first()

    if not appraisal:
        appraisal = AppraisalRecord.query.order_by(AppraisalRecord.created_at.desc()).first()

    if not appraisal:
        return jsonify({
            'success': False,
            'message': 'No appraisal record found for your account. Please ask HR to upload your appraisal document.'
        }), 404

    # Check if reference letter already issued for this appraisal
    existing_ref = ReferenceLetter.query.filter_by(appraisal_id=appraisal.id).first()
    if existing_ref:
        return jsonify({
            'success': True,
            'message': f'Reference Letter {existing_ref.reference_id} is already processed and available for download.',
            'reference': existing_ref.to_dict()
        })

    # Check if Auto-Sign Engine is activated
    from nlc_system.models import SystemSetting
    auto_sign_enabled = SystemSetting.get_val('auto_sign_enabled', 'true') == 'true'

    if not auto_sign_enabled:
        appraisal.status = 'PENDING_APPROVAL'
        db.session.commit()
        return jsonify({
            'success': True,
            'auto_signed': False,
            'message': 'Reference application submitted! Auto-Sign is currently PAUSED, so your application has been queued for manual HR Admin review.',
            'appraisal': appraisal.to_dict()
        })

    # Synthesize factual objective reference letter via NLP Engine
    parsed_data = appraisal.get_parsed_data() or {
        'candidate_name': appraisal.candidate_name,
        'organization': appraisal.organization,
        'job_title': appraisal.job_title,
        'start_date': appraisal.start_date,
        'end_date': appraisal.end_date,
        'overall_score': appraisal.overall_score,
        'attendance_pct': appraisal.attendance_pct,
        'disciplinary_record': appraisal.disciplinary_record,
        'key_achievements': []
    }

    draft = NLPAppraisalProcessor.generate_objective_reference_letter(parsed_data)

    reference_id = SecurityVerificationEngine.generate_reference_id()
    summary_text = draft['summary_text']
    sha256_hash = SecurityVerificationEngine.compute_sha256_hash(
        appraisal.candidate_name, appraisal.organization, appraisal.job_title,
        appraisal.start_date or 'N/A', appraisal.end_date or 'N/A', summary_text
    )

    qr_folder = current_app.config['QR_FOLDER']
    pdf_folder = current_app.config['PDF_FOLDER']
    os.makedirs(qr_folder, exist_ok=True)
    os.makedirs(pdf_folder, exist_ok=True)

    verification_url = SecurityVerificationEngine.get_verification_url(reference_id)
    qr_filename = SecurityVerificationEngine.generate_qr_code(reference_id, verification_url, qr_folder)

    ref_letter = ReferenceLetter(
        reference_id=reference_id,
        appraisal_id=appraisal.id,
        candidate_name=appraisal.candidate_name,
        former_employer=appraisal.organization,
        job_title=appraisal.job_title,
        employment_start=appraisal.start_date or 'N/A',
        employment_end=appraisal.end_date or 'N/A',
        overall_rating=draft['overall_rating'],
        attendance_summary=draft['attendance_summary'],
        key_achievements_json=json.dumps(draft.get('achievements', [])),
        summary_text=summary_text,
        sha256_hash=sha256_hash,
        qr_code_filename=qr_filename,
        status='ISSUED',
        issued_by='System Auto-Sign Engine (Instant Candidate Issuance)'
    )

    db.session.add(ref_letter)
    appraisal.status = 'REFERENCE_GENERATED'
    db.session.commit()

    # Generate ReportLab PDF Certificate
    qr_image_full_path = os.path.join(qr_folder, qr_filename)
    ref_letter.pdf_filename = PDFReferenceGenerator.generate_pdf(ref_letter, qr_image_full_path, pdf_folder)
    db.session.commit()

    return jsonify({
        'success': True,
        'auto_signed': True,
        'message': f'Auto-Sign Engine active! Reference application processed and reference certificate {reference_id} issued instantly without HR delay.',
        'reference': ref_letter.to_dict()
    })

@candidate_bp.route('/download/pdf/<filename>')
def download_pdf(filename):
    """Download official reference certificate PDF."""
    pdf_folder = current_app.config['PDF_FOLDER']
    return send_from_directory(pdf_folder, filename, as_attachment=True)
