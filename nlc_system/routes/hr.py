import os
import json
from flask import Blueprint, render_template, request, jsonify, current_app, redirect, url_for
from werkzeug.utils import secure_filename
from nlc_system.models import db, User, AppraisalRecord, ReferenceLetter, VerificationLog, SystemSetting
from nlc_system.nlp_engine import NLPAppraisalProcessor
from nlc_system.verification import SecurityVerificationEngine
from nlc_system.pdf_generator import PDFReferenceGenerator
from nlc_system.routes.auth import login_required

hr_bp = Blueprint('hr', __name__)

@hr_bp.route('/hr-portal')
@login_required(role='HR_ADMIN')
def hr_portal():
    """Renders the HR / Former Employer Management Portal."""
    appraisals = AppraisalRecord.query.order_by(AppraisalRecord.created_at.desc()).all()
    references = ReferenceLetter.query.order_by(ReferenceLetter.issued_at.desc()).all()
    verifications_count = VerificationLog.query.count()
    auto_sign_enabled = SystemSetting.get_val('auto_sign_enabled', 'true') == 'true'
    return render_template(
        'hr_portal.html',
        appraisals=[a.to_dict() for a in appraisals],
        references=[r.to_dict() for r in references],
        verifications_count=verifications_count,
        auto_sign_enabled=auto_sign_enabled
    )

@hr_bp.route('/api/hr/appraisals', methods=['GET'])
@login_required(role='HR_ADMIN')
def get_appraisals():
    """Fetch list of all appraisal records."""
    appraisals = AppraisalRecord.query.order_by(AppraisalRecord.created_at.desc()).all()
    return jsonify({'success': True, 'appraisals': [a.to_dict() for a in appraisals]})

@hr_bp.route('/api/hr/upload', methods=['POST'])
@login_required(role='HR_ADMIN')
def upload_appraisal():
    """Handles file upload of appraisal records (PDF, DOCX, TXT) and triggers NLP analysis."""
    if 'file' not in request.files:
        # Fallback to JSON payload if text pasted directly
        data = request.json or {}
        raw_text = data.get('raw_text')
        candidate_name = data.get('candidate_name', 'Employee Candidate')
        job_title = data.get('job_title', 'Software Engineer')

        if not raw_text:
            return jsonify({'success': False, 'message': 'No file or raw appraisal text provided'}), 400

        # Run NLP Extraction directly
        extracted = NLPAppraisalProcessor.analyze_appraisal_text(raw_text)
        if candidate_name:
            extracted['candidate_name'] = candidate_name
        if job_title:
            extracted['job_title'] = job_title

        appraisal = AppraisalRecord(
            candidate_name=extracted['candidate_name'],
            candidate_email=f"{extracted['candidate_name'].lower().replace(' ', '.')}@example.co.uk",
            job_title=extracted['job_title'],
            department=extracted.get('department', 'Engineering & Technology'),
            organization=extracted.get('organization', 'M&J Enterprise Ltd (UK)'),
            start_date=extracted.get('start_date', '01 Jan 2021'),
            end_date=extracted.get('end_date', '30 Jun 2025'),
            appraisal_period='2022 - 2025 (Multi-Period Record)',
            raw_text=raw_text,
            parsed_json=json.dumps(extracted),
            overall_score=extracted.get('overall_score', 4.5),
            attendance_pct=extracted.get('attendance_pct', 98.5),
            disciplinary_record=extracted.get('disciplinary_record', 'Clean Record'),
            status='PROCESSED'
        )
        db.session.add(appraisal)
        db.session.commit()

        # Generate draft reference letter
        draft_letter = NLPAppraisalProcessor.generate_objective_reference_letter(extracted)

        return jsonify({
            'success': True,
            'message': 'Appraisal text successfully analyzed by NLP engine!',
            'appraisal': appraisal.to_dict(),
            'extracted_nlp': extracted,
            'draft_letter': draft_letter
        })

    # File upload handling
    file = request.files['file']
    if file.filename == '':
        return jsonify({'success': False, 'message': 'No file selected'}), 400

    filename = secure_filename(file.filename)
    upload_folder = current_app.config['UPLOAD_FOLDER']
    os.makedirs(upload_folder, exist_ok=True)
    file_path = os.path.join(upload_folder, filename)
    file.save(file_path)

    # Extract text and run NLP engine
    raw_text = NLPAppraisalProcessor.extract_text_from_file(file_path)
    extracted = NLPAppraisalProcessor.analyze_appraisal_text(raw_text)

    appraisal = AppraisalRecord(
        candidate_name=extracted['candidate_name'],
        candidate_email=f"{extracted['candidate_name'].lower().replace(' ', '.')}@ukmail.com",
        job_title=extracted['job_title'],
        department=extracted.get('department', 'Operations & Technology'),
        organization=extracted.get('organization', 'M&J Enterprise Ltd (UK)'),
        start_date=extracted.get('start_date', '01 Mar 2021'),
        end_date=extracted.get('end_date', '15 Jun 2025'),
        appraisal_period='2022 - 2025 (Document Uploaded)',
        raw_text=raw_text,
        parsed_json=json.dumps(extracted),
        overall_score=extracted.get('overall_score', 4.5),
        attendance_pct=extracted.get('attendance_pct', 98.5),
        disciplinary_record=extracted.get('disciplinary_record', 'Clean Record'),
        status='PROCESSED'
    )
    db.session.add(appraisal)
    db.session.commit()

    draft_letter = NLPAppraisalProcessor.generate_objective_reference_letter(extracted)

    return jsonify({
        'success': True,
        'message': f'File "{filename}" uploaded and parsed by spaCy NLP engine!',
        'appraisal': appraisal.to_dict(),
        'extracted_nlp': extracted,
        'draft_letter': draft_letter
    })

@hr_bp.route('/api/hr/issue-reference', methods=['POST'])
@login_required(role='HR_ADMIN')
def issue_reference():
    """
    Digitally signs and issues a verified employment reference letter
    with Unique Reference ID, QR code, and SHA-256 cryptographic hash.
    """
    data = request.json or {}
    appraisal_id = data.get('appraisal_id')

    appraisal = AppraisalRecord.query.get(appraisal_id)
    if not appraisal:
        return jsonify({'success': False, 'message': 'Appraisal record not found'}), 404

    parsed_data = appraisal.get_parsed_data()
    
    # Human-in-the-loop override capabilities
    candidate_name = data.get('candidate_name') or appraisal.candidate_name
    job_title = data.get('job_title') or appraisal.job_title
    former_employer = data.get('former_employer') or appraisal.organization
    employment_start = data.get('employment_start') or appraisal.start_date
    employment_end = data.get('employment_end') or appraisal.end_date
    overall_rating = data.get('overall_rating') or f"{appraisal.overall_score:.1f} / 5.0 (Exceeds Expectations)"
    attendance_summary = data.get('attendance_summary') or f"{appraisal.attendance_pct:.1f}% Verified Attendance"
    achievements = data.get('achievements') or parsed_data.get('key_achievements', [])

    # Re-generate standardized summary text
    summary_text = (
        f"TO WHOM IT MAY CONCERN\n\n"
        f"RE: OFFICIAL EMPLOYMENT REFERENCE - {candidate_name.upper()}\n\n"
        f"This factual employment reference is issued by {former_employer} in accordance with UK employment reference guidelines "
        f"(ACAS Code of Practice & CIPD Standards) based on documented performance appraisal records.\n\n"
        f"1. EMPLOYMENT DETAILS:\n"
        f"• Candidate Name: {candidate_name}\n"
        f"• Job Title: {job_title}\n"
        f"• Dates of Employment: {employment_start} to {employment_end}\n"
        f"• Organization: {former_employer}\n\n"
        f"2. OBJECTIVE APPRAISAL EVIDENCE:\n"
        f"• Verified Appraisal Rating: {overall_rating}\n"
        f"• Recorded Attendance Rate: {attendance_summary}\n"
        f"• Disciplinary Status: {appraisal.disciplinary_record}\n\n"
        f"3. KEY VERIFIED ACHIEVEMENTS:\n" +
        "\n".join([f"• {ach}" for ach in achievements]) +
        f"\n\n"
        f"This document represents a true, accurate, and objective summary derived directly from internal company appraisal records."
    )

    reference_id = SecurityVerificationEngine.generate_reference_id()
    sha256_hash = SecurityVerificationEngine.compute_sha256_hash(
        candidate_name, former_employer, job_title, employment_start, employment_end, summary_text
    )

    qr_folder = current_app.config['QR_FOLDER']
    pdf_folder = current_app.config['PDF_FOLDER']
    
    verification_url = SecurityVerificationEngine.get_verification_url(reference_id)
    qr_filename = SecurityVerificationEngine.generate_qr_code(reference_id, verification_url, qr_folder)

    ref_letter = ReferenceLetter(
        reference_id=reference_id,
        appraisal_id=appraisal.id,
        candidate_name=candidate_name,
        former_employer=former_employer,
        job_title=job_title,
        employment_start=employment_start,
        employment_end=employment_end,
        overall_rating=overall_rating,
        attendance_summary=attendance_summary,
        key_achievements_json=json.dumps(achievements),
        summary_text=summary_text,
        sha256_hash=sha256_hash,
        qr_code_filename=qr_filename,
        status='ISSUED',
        issued_by='HR Operations Department'
    )

    db.session.add(ref_letter)
    appraisal.status = 'REFERENCE_GENERATED'
    db.session.commit()

    # Build PDF Document
    qr_image_full_path = os.path.join(qr_folder, qr_filename)
    ref_letter.pdf_filename = PDFReferenceGenerator.generate_pdf(ref_letter, qr_image_full_path, pdf_folder)
    db.session.commit()

    return jsonify({
        'success': True,
        'message': f'Reference Letter {reference_id} successfully issued with QR code and SHA-256 digital signature!',
        'reference': ref_letter.to_dict()
    })

@hr_bp.route('/hr/create-employee', methods=['GET'])
@login_required(role='HR_ADMIN')
def create_employee_page():
    """Renders the Create Employee Record page."""
    return render_template('create_employee.html')

@hr_bp.route('/api/hr/create-employee', methods=['POST'])
@login_required(role='HR_ADMIN')
def create_employee_record():
    """Creates a new employee appraisal record manually or from structured input."""
    data = request.json or request.form.to_dict() or {}
    
    candidate_name = data.get('candidate_name', '').strip()
    candidate_email = data.get('candidate_email', '').strip()
    job_title = data.get('job_title', '').strip()
    department = data.get('department', '').strip() or 'Technology & Operations'
    organization = data.get('organization', '').strip() or 'M&J Enterprise Ltd (UK)'
    start_date = data.get('start_date', '').strip() or '01 Jan 2021'
    end_date = data.get('end_date', '').strip() or '15 Jun 2025'
    appraisal_period = data.get('appraisal_period', '').strip() or '2022 - 2025 (Annual Cycles)'
    
    try:
        overall_score = float(data.get('overall_score') or 4.5)
    except (ValueError, TypeError):
        overall_score = 4.5

    try:
        attendance_pct = float(data.get('attendance_pct') or 98.5)
    except (ValueError, TypeError):
        attendance_pct = 98.5

    disciplinary_record = data.get('disciplinary_record', '').strip() or 'Clean Record (No Warnings)'
    summary_text = data.get('summary_text', '').strip() or f"Appraisal Record for {candidate_name} ({job_title})"

    if not candidate_name or not job_title:
        return jsonify({'success': False, 'message': 'Candidate Name and Job Title are required fields.'}), 400

    if not candidate_email:
        candidate_email = f"{candidate_name.lower().replace(' ', '.')}@ukmail.com"

    # Run NLP Extraction on summary_text to parse key achievements
    extracted = NLPAppraisalProcessor.analyze_appraisal_text(summary_text)
    extracted['candidate_name'] = candidate_name
    extracted['job_title'] = job_title
    extracted['organization'] = organization
    extracted['overall_score'] = overall_score
    extracted['attendance_pct'] = attendance_pct
    extracted['disciplinary_record'] = disciplinary_record

    appraisal = AppraisalRecord(
        candidate_name=candidate_name,
        candidate_email=candidate_email,
        job_title=job_title,
        department=department,
        organization=organization,
        start_date=start_date,
        end_date=end_date,
        appraisal_period=appraisal_period,
        raw_text=summary_text,
        parsed_json=json.dumps(extracted),
        overall_score=overall_score,
        attendance_pct=attendance_pct,
        disciplinary_record=disciplinary_record,
        status='PROCESSED'
    )

    db.session.add(appraisal)
    db.session.commit()

    return jsonify({
        'success': True,
        'message': f'Employee appraisal record for {candidate_name} created successfully!',
        'appraisal': appraisal.to_dict()
    })

@hr_bp.route('/hr/mail-config', methods=['GET'])
@login_required(role='HR_ADMIN')
def mail_config_page():
    """Renders HR Mail Configuration Page."""
    from nlc_system.mail_utils import get_mail_config
    config = get_mail_config()
    return render_template('mail_config.html', mail_config=config.to_dict())

@hr_bp.route('/api/hr/mail-config', methods=['POST'])
@login_required(role='HR_ADMIN')
def update_mail_config():
    """Saves or updates system SMTP mail configuration settings."""
    from nlc_system.mail_utils import get_mail_config
    config = get_mail_config()

    data = request.json or request.form.to_dict() or {}
    
    config.smtp_server = data.get('smtp_server', '').strip() or 'smtp.gmail.com'
    try:
        config.smtp_port = int(data.get('smtp_port', 587))
    except (ValueError, TypeError):
        config.smtp_port = 587

    config.smtp_user = data.get('smtp_user', '').strip()
    if 'smtp_password' in data and data['smtp_password'] != '':
        config.smtp_password = data.get('smtp_password', '')
    config.sender_name = data.get('sender_name', '').strip() or 'NLC HR System'
    config.sender_email = data.get('sender_email', '').strip() or 'no-reply@nlc-referencing.co.uk'
    config.use_tls = bool(data.get('use_tls'))
    config.use_ssl = bool(data.get('use_ssl'))

    db.session.commit()

    return jsonify({
        'success': True,
        'message': 'System SMTP mail configuration updated successfully!',
        'mail_config': config.to_dict()
    })

@hr_bp.route('/api/hr/test-mail', methods=['POST'])
@login_required(role='HR_ADMIN')
def test_mail():
    """Dispatches a test email using saved SMTP settings."""
    from nlc_system.mail_utils import send_system_email
    data = request.json or request.form.to_dict() or {}
    test_email = data.get('test_email', '').strip() or session.get('email') or 'hr@mjenterprise.co.uk'

    subject = "SMTP Connection Test - NLC Referencing System"
    body = (
        "Hello HR Administrator,\n\n"
        "This is a test notification confirming that your NLC System SMTP Mail Settings are configured correctly.\n\n"
        "System: NLC Intelligent Employment Reference System (UK)"
    )

    sent_ok, msg = send_system_email(test_email, subject, body)
    if sent_ok:
        return jsonify({'success': True, 'message': f'Test email dispatched successfully to {test_email}!'})
    else:
        return jsonify({'success': False, 'message': f'Test email dispatch failed: {msg}'}), 400


@hr_bp.route('/api/hr/appraisal/<int:appraisal_id>', methods=['GET'])
@login_required(role='HR_ADMIN')
def get_appraisal(appraisal_id):
    """Fetch details of a single appraisal record."""
    appraisal = AppraisalRecord.query.get(appraisal_id)
    if not appraisal:
        return jsonify({'success': False, 'message': 'Appraisal record not found'}), 404
    return jsonify({'success': True, 'appraisal': appraisal.to_dict()})


@hr_bp.route('/api/hr/appraisal/<int:appraisal_id>', methods=['PUT', 'POST'])
@login_required(role='HR_ADMIN')
def update_appraisal(appraisal_id):
    """Update details of an existing appraisal record."""
    appraisal = AppraisalRecord.query.get(appraisal_id)
    if not appraisal:
        return jsonify({'success': False, 'message': 'Appraisal record not found'}), 404

    data = request.json or request.form.to_dict() or {}

    if 'candidate_name' in data and data['candidate_name'].strip():
        appraisal.candidate_name = data['candidate_name'].strip()
    if 'candidate_email' in data:
        appraisal.candidate_email = data['candidate_email'].strip()
    if 'job_title' in data and data['job_title'].strip():
        appraisal.job_title = data['job_title'].strip()
    if 'department' in data:
        appraisal.department = data['department'].strip()
    if 'organization' in data:
        appraisal.organization = data['organization'].strip()
    if 'start_date' in data:
        appraisal.start_date = data['start_date'].strip()
    if 'end_date' in data:
        appraisal.end_date = data['end_date'].strip()
    if 'appraisal_period' in data:
        appraisal.appraisal_period = data['appraisal_period'].strip()
    if 'disciplinary_record' in data:
        appraisal.disciplinary_record = data['disciplinary_record'].strip()

    if 'overall_score' in data and data['overall_score'] is not None:
        try:
            appraisal.overall_score = float(data['overall_score'])
        except (ValueError, TypeError):
            pass

    if 'attendance_pct' in data and data['attendance_pct'] is not None:
        try:
            appraisal.attendance_pct = float(data['attendance_pct'])
        except (ValueError, TypeError):
            pass

    db.session.commit()
    return jsonify({
        'success': True,
        'message': f'Appraisal record for {appraisal.candidate_name} updated successfully!',
        'appraisal': appraisal.to_dict()
    })


@hr_bp.route('/api/hr/appraisal/<int:appraisal_id>', methods=['DELETE'])
@login_required(role='HR_ADMIN')
def delete_appraisal(appraisal_id):
    """Delete an appraisal record and its associated references."""
    appraisal = AppraisalRecord.query.get(appraisal_id)
    if not appraisal:
        return jsonify({'success': False, 'message': 'Appraisal record not found'}), 404

    candidate_name = appraisal.candidate_name

    # Delete any associated ReferenceLetter records first
    ReferenceLetter.query.filter_by(appraisal_id=appraisal.id).delete()

    db.session.delete(appraisal)
    db.session.commit()

    return jsonify({
        'success': True,
        'message': f'Appraisal record for {candidate_name} has been deleted successfully.'
    })


@hr_bp.route('/api/hr/auto-sign-status', methods=['GET'])
@login_required(role='HR_ADMIN')
def get_auto_sign_status():
    """Returns current Auto-Sign Mode status."""
    enabled = SystemSetting.get_val('auto_sign_enabled', 'true') == 'true'
    return jsonify({'success': True, 'auto_sign_enabled': enabled})


@hr_bp.route('/api/hr/auto-sign-toggle', methods=['POST'])
@login_required(role='HR_ADMIN')
def toggle_auto_sign():
    """Toggles Auto-Sign Mode ON or OFF and persists state in database."""
    data = request.json or {}
    if 'enabled' in data:
        is_enabled = bool(data['enabled'])
    else:
        current_val = SystemSetting.get_val('auto_sign_enabled', 'true')
        is_enabled = (current_val != 'true')

    new_val = 'true' if is_enabled else 'false'
    SystemSetting.set_val('auto_sign_enabled', new_val)

    # Re-verify directly from DB
    saved_val = SystemSetting.get_val('auto_sign_enabled', new_val)
    enabled = (saved_val == 'true')

    message = "Auto-Sign Mode ACTIVATED! Incoming candidate requests will be automatically signed & issued instantly." if enabled else "Auto-Sign Mode PAUSED. Manual HR review will be required for reference issuance."
    return jsonify({'success': True, 'auto_sign_enabled': enabled, 'message': message})


@hr_bp.route('/hr/account', methods=['GET'])
@login_required(role='HR_ADMIN')
def hr_account_page():
    """Renders the HR Admin Account Settings page."""
    from flask import session
    user_id = session.get('user_id')
    user = User.query.get(user_id)
    if not user:
        return redirect(url_for('auth.login'))
    return render_template('hr_account.html', user=user.to_dict())


@hr_bp.route('/api/hr/account', methods=['POST'])
@login_required(role='HR_ADMIN')
def update_hr_account():
    """Updates HR Admin account credentials (email and/or password)."""
    from flask import session
    user_id = session.get('user_id')
    user = User.query.get(user_id)
    if not user:
        return jsonify({'success': False, 'message': 'User session not found.'}), 404

    data = request.json or request.form.to_dict() or {}
    email = data.get('email', '').strip()
    current_password = data.get('current_password', '').strip()
    new_password = data.get('new_password', '').strip()
    confirm_password = data.get('confirm_password', '').strip()

    if not current_password:
        return jsonify({'success': False, 'message': 'Current password is required to verify identity.'}), 400

    if not user.check_password(current_password):
        return jsonify({'success': False, 'message': 'Incorrect current password.'}), 400

    # 1. Update email if changed
    if email and email != user.email:
        # Check if email is already in use by another user
        existing_user = User.query.filter(User.email == email, User.id != user.id).first()
        if existing_user:
            return jsonify({'success': False, 'message': 'Email address is already in use by another user.'}), 400
        user.email = email
        session['email'] = email

    # 2. Update password if requested
    if new_password:
        if new_password != confirm_password:
            return jsonify({'success': False, 'message': 'New password and password confirmation do not match.'}), 400
        if len(new_password) < 6:
            return jsonify({'success': False, 'message': 'New password must be at least 6 characters long.'}), 400
        user.set_password(new_password)

    try:
        db.session.commit()
        return jsonify({'success': True, 'message': 'Account settings updated successfully!'})
    except Exception as e:
        db.session.rollback()
        return jsonify({'success': False, 'message': f'Failed to update settings: {str(e)}'}), 500






