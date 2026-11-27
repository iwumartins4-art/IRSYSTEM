import os

BASE_DIR = os.path.abspath(os.path.dirname(__file__))

class Config:
    SECRET_KEY = os.environ.get('SECRET_KEY') or 'nlc-intelligent-reference-secret-key-2026'
    SQLALCHEMY_DATABASE_URI = os.environ.get('DATABASE_URL') or f"sqlite:///{os.path.join(BASE_DIR, 'nlc_system.db')}"
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    UPLOAD_FOLDER = os.path.join(BASE_DIR, 'static', 'uploads')
    QR_FOLDER = os.path.join(BASE_DIR, 'static', 'qr_codes')
    PDF_FOLDER = os.path.join(BASE_DIR, 'static', 'pdfs')
    
    SPACY_MODEL = 'en_core_web_sm'
    
    # UK Legal & Compliance Standards
    ACAS_GUIDELINES_VERSION = '2023.1'
    CIPD_REFERENCE_STANDARD = 'Standardized Objective Referencing v2'
    GDPR_COMPLIANCE_MODE = True

    # Verification & Public Portal Domain
    SYSTEM_DOMAIN = os.environ.get('SYSTEM_DOMAIN') or 'www.nlcsystem.com'
    SYSTEM_BASE_URL = os.environ.get('SYSTEM_BASE_URL') or f"https://{SYSTEM_DOMAIN}"
