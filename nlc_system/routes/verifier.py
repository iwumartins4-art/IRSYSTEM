from flask import Blueprint, render_template, request, jsonify
from nlc_system.models import db, ReferenceLetter, VerificationLog
from nlc_system.verification import SecurityVerificationEngine

verifier_bp = Blueprint('verifier', __name__)

@verifier_bp.route('/verifier-portal')
def verifier_portal():
    """Renders the Public Reference Verification Portal."""
    recent_logs = VerificationLog.query.order_by(VerificationLog.timestamp.desc()).limit(10).all()
    return render_template(
        'verifier_portal.html',
        recent_logs=[l.to_dict() for l in recent_logs]
    )

@verifier_bp.route('/verify/<reference_id>')
def verify_page(reference_id):
    """Direct landing page when prospective employer scans QR code or clicks verification link."""
    ref_letter = ReferenceLetter.query.filter_by(reference_id=reference_id).first()
    
    # Log verification attempt
    client_ip = request.remote_addr or '127.0.0.1'
    is_valid = bool(ref_letter and ref_letter.status == 'ISSUED')

    log = VerificationLog(
        reference_id=reference_id,
        verifier_ip=client_ip,
        verifier_org=request.args.get('org', 'External Prospective Employer (QR Scan)'),
        verification_method='QR_CODE_SCAN' if 'qr' in request.args else 'DIRECT_URL_LOOKUP',
        is_valid=is_valid
    )
    db.session.add(log)
    db.session.commit()

    if not ref_letter:
        return render_template('verifier_portal.html', error=f"Reference ID '{reference_id}' was not found in the UK Reference Registry.", reference=None)

    verification_result = SecurityVerificationEngine.verify_authenticity(ref_letter)

    return render_template(
        'verifier_portal.html',
        reference=ref_letter.to_dict(),
        verification_result=verification_result,
        searched_id=reference_id
    )

@verifier_bp.route('/api/verify/<reference_id>', methods=['GET'])
def api_verify_lookup(reference_id):
    """API endpoint for Reference ID lookup and cryptographic validation."""
    ref_letter = ReferenceLetter.query.filter_by(reference_id=reference_id).first()
    
    client_ip = request.remote_addr or '127.0.0.1'
    verifier_org = request.args.get('org', 'Prospective Employer (API Lookup)')

    if not ref_letter:
        log = VerificationLog(
            reference_id=reference_id,
            verifier_ip=client_ip,
            verifier_org=verifier_org,
            verification_method='API_LOOKUP',
            is_valid=False
        )
        db.session.add(log)
        db.session.commit()
        return jsonify({
            'success': False,
            'is_authentic': False,
            'message': f"Reference identifier '{reference_id}' is not registered in the system."
        }), 404

    verification_result = SecurityVerificationEngine.verify_authenticity(ref_letter)

    log = VerificationLog(
        reference_id=reference_id,
        verifier_ip=client_ip,
        verifier_org=verifier_org,
        verification_method='API_LOOKUP',
        is_valid=verification_result['is_valid']
    )
    db.session.add(log)
    db.session.commit()

    return jsonify({
        'success': True,
        'is_authentic': verification_result['is_valid'],
        'status_message': verification_result['status_message'],
        'reference': ref_letter.to_dict(),
        'verification_metadata': {
            'computed_hash': verification_result['computed_hash'],
            'stored_hash': ref_letter.sha256_hash,
            'acas_compliant': True,
            'gdpr_compliant': True,
            'issuing_body': ref_letter.former_employer
        }
    })
