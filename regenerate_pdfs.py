import os
import sys

sys.path.insert(0, os.path.abspath(os.path.dirname(__file__)))

from app import app
from nlc_system.models import db, ReferenceLetter
from nlc_system.pdf_generator import PDFReferenceGenerator

def force_regenerate():
    with app.app_context():
        references = ReferenceLetter.query.all()
        qr_folder = app.config['QR_FOLDER']
        pdf_folder = app.config['PDF_FOLDER']
        
        root_dir = os.path.abspath(os.path.dirname(__file__))
        logo_path = os.path.join(root_dir, 'static', 'logo.png')
        print(f"Root dir: {root_dir}")
        print(f"Checking logo path: {logo_path} -> Exists: {os.path.exists(logo_path)}")

        from nlc_system.verification import SecurityVerificationEngine

        for ref in references:
            # Re-generate QR code image pointing to www.nlcsystem.com verification URL
            verification_url = SecurityVerificationEngine.get_verification_url(ref.reference_id)
            qr_filename = SecurityVerificationEngine.generate_qr_code(ref.reference_id, verification_url, qr_folder)
            ref.qr_code_filename = qr_filename

            qr_image = os.path.join(qr_folder, qr_filename)
            pdf_file = PDFReferenceGenerator.generate_pdf(ref, qr_image, pdf_folder)
            ref.pdf_filename = pdf_file
            print(f"Successfully regenerated QR ({verification_url}) and PDF for {ref.reference_id}: {pdf_file}")
            
        db.session.commit()
        print("All QR barcodes & PDF files successfully updated with www.nlcsystem.com verification links!")

if __name__ == '__main__':
    force_regenerate()
