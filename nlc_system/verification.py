import hashlib
import os
import random
import string
import qrcode
from PIL import Image

class SecurityVerificationEngine:
    """
    Verification & Cryptographic Security Engine for UK Intelligent Employment Reference System.
    Generates unique reference identifiers, computes SHA-256 cryptographic signatures,
    and produces scannable QR codes linking directly to public verification endpoints.
    """

    @staticmethod
    def generate_reference_id():
        """Generates a unique reference identifier format e.g. REF-2026-X89F2A"""
        random_str = ''.join(random.choices(string.ascii_uppercase + string.digits, k=6))
        return f"REF-2026-{random_str}"

    @staticmethod
    def compute_sha256_hash(candidate_name, former_employer, job_title, start_date, end_date, summary_text):
        """Computes a SHA-256 cryptographic hash fingerprint of reference content."""
        payload = f"{candidate_name}|{former_employer}|{job_title}|{start_date}|{end_date}|{summary_text}"
        return hashlib.sha256(payload.encode('utf-8')).hexdigest()

    @staticmethod
    def get_verification_url(reference_id, base_url=None):
        """Constructs the canonical verification URL pointing to www.nlcsystem.com"""
        if not base_url:
            from flask import current_app
            try:
                base_url = current_app.config.get('SYSTEM_BASE_URL', 'https://www.nlcsystem.com')
            except RuntimeError:
                base_url = 'https://www.nlcsystem.com'
        return f"{base_url.rstrip('/')}/verify/{reference_id}"

    @staticmethod
    def generate_qr_code(reference_id, target_url=None, output_folder=None):
        """
        Generates a high-quality, high-contrast QR code image linking to the verification URL
        (e.g. https://www.nlcsystem.com/verify/<reference_id>) and saves it in static/qr_codes/<reference_id>.png
        """
        if not output_folder:
            from flask import current_app
            try:
                output_folder = current_app.config.get('QR_FOLDER')
            except RuntimeError:
                output_folder = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'static', 'qr_codes')

        if not os.path.exists(output_folder):
            os.makedirs(output_folder, exist_ok=True)

        if not target_url:
            target_url = SecurityVerificationEngine.get_verification_url(reference_id)

        qr = qrcode.QRCode(
            version=None,
            error_correction=qrcode.constants.ERROR_CORRECT_M,
            box_size=10,
            border=2,
        )
        qr.add_data(target_url)
        qr.make(fit=True)

        # High-contrast scannable QR code: dark modules on crisp pure white background
        img = qr.make_image(fill_color="#0F172A", back_color="#FFFFFF")
        filename = f"{reference_id}.png"
        filepath = os.path.join(output_folder, filename)
        img.save(filepath)
        return filename

    @classmethod
    def verify_authenticity(cls, reference_record, test_hash=None):
        """
        Verifies that a reference record hash matches the recorded cryptographic fingerprint.
        """
        computed = cls.compute_sha256_hash(
            reference_record.candidate_name,
            reference_record.former_employer,
            reference_record.job_title,
            reference_record.employment_start,
            reference_record.employment_end,
            reference_record.summary_text
        )
        
        is_valid = (computed == reference_record.sha256_hash)
        if test_hash:
            is_valid = is_valid and (test_hash == reference_record.sha256_hash)
            
        return {
            'is_valid': is_valid,
            'computed_hash': computed,
            'stored_hash': reference_record.sha256_hash,
            'status_message': "AUTHENTIC & UNTAMPERED" if is_valid else "TAMPERING DETECTED / INVALID"
        }
