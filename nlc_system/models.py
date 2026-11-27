from datetime import datetime
from flask_sqlalchemy import SQLAlchemy
import json

db = SQLAlchemy()

from werkzeug.security import generate_password_hash, check_password_hash

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=True)
    role = db.Column(db.String(30), nullable=False, default='HR_ADMIN') # HR_ADMIN, VERIFIER, CANDIDATE
    organization = db.Column(db.String(150), nullable=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        if not self.password_hash:
            return False
        return check_password_hash(self.password_hash, password)

    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'role': self.role,
            'organization': self.organization
        }

class AppraisalRecord(db.Model):
    __tablename__ = 'appraisal_records'
    id = db.Column(db.Integer, primary_key=True)
    candidate_name = db.Column(db.String(150), nullable=False)
    candidate_email = db.Column(db.String(120), nullable=True)
    job_title = db.Column(db.String(150), nullable=False)
    department = db.Column(db.String(100), nullable=True)
    organization = db.Column(db.String(150), nullable=False)
    start_date = db.Column(db.String(50), nullable=True)
    end_date = db.Column(db.String(50), nullable=True)
    appraisal_period = db.Column(db.String(50), nullable=True) # e.g. "2023-2025 (3 Periods)"
    raw_text = db.Column(db.Text, nullable=False)
    parsed_json = db.Column(db.Text, nullable=True) # JSON representation of extracted entities
    overall_score = db.Column(db.Float, default=4.0) # e.g. 4.5 out of 5.0
    attendance_pct = db.Column(db.Float, default=98.0) # e.g. 98.5%
    disciplinary_record = db.Column(db.String(255), default="None (Clear Record)")
    status = db.Column(db.String(30), default='PROCESSED') # UPLOADED, PROCESSED, REFERENCE_GENERATED
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def get_parsed_data(self):
        if self.parsed_json:
            try:
                return json.loads(self.parsed_json)
            except:
                return {}
        return {}

    def to_dict(self):
        return {
            'id': self.id,
            'candidate_name': self.candidate_name,
            'candidate_email': self.candidate_email,
            'job_title': self.job_title,
            'department': self.department,
            'organization': self.organization,
            'start_date': self.start_date,
            'end_date': self.end_date,
            'appraisal_period': self.appraisal_period,
            'overall_score': self.overall_score,
            'attendance_pct': self.attendance_pct,
            'disciplinary_record': self.disciplinary_record,
            'parsed_data': self.get_parsed_data(),
            'status': self.status,
            'created_at': self.created_at.strftime('%Y-%m-%d %H:%M:%S')
        }

class ReferenceLetter(db.Model):
    __tablename__ = 'reference_letters'
    id = db.Column(db.Integer, primary_key=True)
    reference_id = db.Column(db.String(50), unique=True, nullable=False) # e.g. REF-2026-894A2F
    appraisal_id = db.Column(db.Integer, db.ForeignKey('appraisal_records.id'), nullable=False)
    candidate_name = db.Column(db.String(150), nullable=False)
    former_employer = db.Column(db.String(150), nullable=False)
    job_title = db.Column(db.String(150), nullable=False)
    employment_start = db.Column(db.String(50), nullable=False)
    employment_end = db.Column(db.String(50), nullable=False)
    overall_rating = db.Column(db.String(50), nullable=False)
    attendance_summary = db.Column(db.String(100), nullable=False)
    key_achievements_json = db.Column(db.Text, nullable=True) # JSON list of bullet points
    summary_text = db.Column(db.Text, nullable=False)
    sha256_hash = db.Column(db.String(64), nullable=False)
    qr_code_filename = db.Column(db.String(255), nullable=True)
    pdf_filename = db.Column(db.String(255), nullable=True)
    status = db.Column(db.String(30), default='ISSUED') # DRAFT, ISSUED, REVOKED
    issued_by = db.Column(db.String(100), default='HR Operations Dept')
    issued_at = db.Column(db.DateTime, default=datetime.utcnow)

    appraisal = db.relationship('AppraisalRecord', backref=db.backref('references', lazy=True))

    def get_achievements(self):
        if self.key_achievements_json:
            try:
                return json.loads(self.key_achievements_json)
            except:
                return []
        return []

    def to_dict(self):
        return {
            'id': self.id,
            'reference_id': self.reference_id,
            'appraisal_id': self.appraisal_id,
            'candidate_name': self.candidate_name,
            'former_employer': self.former_employer,
            'job_title': self.job_title,
            'employment_start': self.employment_start,
            'employment_end': self.employment_end,
            'overall_rating': self.overall_rating,
            'attendance_summary': self.attendance_summary,
            'key_achievements': self.get_achievements(),
            'summary_text': self.summary_text,
            'sha256_hash': self.sha256_hash,
            'qr_code_url': f'/static/qr_codes/{self.qr_code_filename}' if self.qr_code_filename else None,
            'pdf_url': f'/static/pdfs/{self.pdf_filename}' if self.pdf_filename else None,
            'status': self.status,
            'issued_by': self.issued_by,
            'issued_at': self.issued_at.strftime('%Y-%m-%d %H:%M:%S')
        }

class VerificationLog(db.Model):
    __tablename__ = 'verification_logs'
    id = db.Column(db.Integer, primary_key=True)
    reference_id = db.Column(db.String(50), nullable=False)
    verifier_ip = db.Column(db.String(45), nullable=True)
    verifier_org = db.Column(db.String(150), nullable=True, default='External Prospective Employer')
    verification_method = db.Column(db.String(50), default='UNIQUE_ID_LOOKUP') # UNIQUE_ID_LOOKUP, QR_SCAN
    is_valid = db.Column(db.Boolean, default=True)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'reference_id': self.reference_id,
            'verifier_org': self.verifier_org,
            'verification_method': self.verification_method,
            'is_valid': self.is_valid,
            'timestamp': self.timestamp.strftime('%Y-%m-%d %H:%M:%S')
        }

class MailConfig(db.Model):
    __tablename__ = 'mail_config'
    id = db.Column(db.Integer, primary_key=True)
    smtp_server = db.Column(db.String(150), default='smtp.gmail.com')
    smtp_port = db.Column(db.Integer, default=587)
    smtp_user = db.Column(db.String(150), default='hr.system@ukmail.com')
    smtp_password = db.Column(db.String(255), default='')
    sender_name = db.Column(db.String(150), default='NLC HR Operations System')
    sender_email = db.Column(db.String(150), default='no-reply@nlc-referencing.co.uk')
    use_tls = db.Column(db.Boolean, default=True)
    use_ssl = db.Column(db.Boolean, default=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'smtp_server': self.smtp_server,
            'smtp_port': self.smtp_port,
            'smtp_user': self.smtp_user,
            'smtp_password': self.smtp_password,
            'sender_name': self.sender_name,
            'sender_email': self.sender_email,
            'use_tls': self.use_tls,
            'use_ssl': self.use_ssl,
            'updated_at': self.updated_at.strftime('%Y-%m-%d %H:%M:%S') if self.updated_at else ''
        }

class SystemSetting(db.Model):
    __tablename__ = 'system_settings'
    id = db.Column(db.Integer, primary_key=True)
    key = db.Column(db.String(50), unique=True, nullable=False)
    value = db.Column(db.String(255), nullable=False)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    @classmethod
    def get_val(cls, key, default='true'):
        try:
            db.session.expire_all()
            setting = cls.query.filter_by(key=key).first()
            return setting.value if setting else default
        except Exception:
            return default

    @classmethod
    def set_val(cls, key, value):
        try:
            setting = cls.query.filter_by(key=key).first()
            if not setting:
                setting = cls(key=key, value=str(value))
                db.session.add(setting)
            else:
                setting.value = str(value)
            db.session.commit()
            db.session.expire_all()
            return setting
        except Exception:
            db.session.rollback()
            return None

    def to_dict(self):
        return {
            'id': self.id,
            'key': self.key,
            'value': self.value,
            'updated_at': self.updated_at.strftime('%Y-%m-%d %H:%M:%S') if self.updated_at else ''
        }

