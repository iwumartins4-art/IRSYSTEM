from flask import Blueprint, render_template, jsonify, current_app
from nlc_system.models import AppraisalRecord, ReferenceLetter, VerificationLog

main_bp = Blueprint('main', __name__)

@main_bp.route('/')
def index():
    """System Landing Page presenting the 3 Portals."""
    total_appraisals = AppraisalRecord.query.count()
    total_references = ReferenceLetter.query.count()
    total_verifications = VerificationLog.query.count()
    
    recent_references = ReferenceLetter.query.order_by(ReferenceLetter.issued_at.desc()).limit(5).all()

    return render_template(
        'index.html',
        total_appraisals=total_appraisals,
        total_references=total_references,
        total_verifications=total_verifications,
        recent_references=[r.to_dict() for r in recent_references]
    )

@main_bp.route('/api/stats')
def api_stats():
    """Returns real-time system metrics API."""
    return jsonify({
        'status': 'HEALTHY',
        'appraisals_processed': AppraisalRecord.query.count(),
        'references_issued': ReferenceLetter.query.count(),
        'verifications_logged': VerificationLog.query.count(),
        'legal_standards': ['ACAS 2023.1', 'CIPD Factual Standard', 'UK GDPR Compliance']
    })
