import json
import os
from datetime import datetime
from nlc_system.models import db, User, AppraisalRecord, ReferenceLetter, VerificationLog
from nlc_system.verification import SecurityVerificationEngine
from nlc_system.pdf_generator import PDFReferenceGenerator

def seed_sample_data(app):
    """Seed initial sample users, appraisal records, and reference letters for demonstration."""
    with app.app_context():
        db.create_all()

        # Check if users already seeded
        if User.query.first():
            return

        print("Seeding sample UK appraisal data and references...")

        # 1. Users
        hr_user = User(username='hr_admin', email='hr@mjenterprise.co.uk', role='HR_ADMIN', organization='M&J Enterprise Ltd (UK)')
        hr_user.set_password('password123')
        
        verifier_user = User(username='verifier_ty', email='recruitment@companyty.co.uk', role='VERIFIER', organization='Company TY Corp')
        verifier_user.set_password('password123')
        
        candidate_user = User(username='sarah_j', email='sarah.jenkins@ukmail.com', role='CANDIDATE', organization='M&J Enterprise Ltd (UK)')
        candidate_user.set_password('password123')
        
        db.session.add_all([hr_user, verifier_user, candidate_user])

        # 2. Sample Appraisal Records (Multi-Period Appraisals)
        appraisal_1 = AppraisalRecord(
            candidate_name='Sarah Jenkins',
            candidate_email='sarah.jenkins@ukmail.com',
            job_title='Senior Software Engineer',
            department='Technology & Cloud Systems',
            organization='M&J Enterprise Ltd (UK)',
            start_date='01 March 2021',
            end_date='15 June 2025',
            appraisal_period='2022 - 2025 (3 Annual Appraisal Cycles)',
            raw_text="""PERFORMANCE APPRAISAL SUMMARY RECORD (M&J Enterprise Ltd)
Employee Name: Sarah Jenkins
Job Title: Senior Software Engineer
Department: Technology & Cloud Systems
Employment Dates: 01 March 2021 to 15 June 2025

Appraisal Period 1 (2022/2023): Score 4.6 / 5.0 - Exceeds Expectations
Appraisal Period 2 (2023/2024): Score 4.8 / 5.0 - Outstanding Performance
Appraisal Period 3 (2024/2025): Score 4.7 / 5.0 - Exceeds Expectations

Verified Attendance Record: 99.2% Presence Rate across 4 years.
Disciplinary Record: Clean Record (No disciplinary actions or formal warnings).

Key Verified Achievements & Responsibilities:
• Successfully led the migration of legacy microservices to high-availability cloud architecture, improving response latency by 35%.
• Architected automated CI/CD deployment pipelines reduced software deployment times from 4 hours to 15 minutes.
• Mentored 6 junior and mid-level software developers, earning company-wide Excellence in Leadership Recognition.
• Consistently delivered quarterly project goals within scope and under allocated budget.""",
            parsed_json=json.dumps({
                'candidate_name': 'Sarah Jenkins',
                'organization': 'M&J Enterprise Ltd (UK)',
                'job_title': 'Senior Software Engineer',
                'start_date': '01 March 2021',
                'end_date': '15 June 2025',
                'overall_score': 4.7,
                'attendance_pct': 99.2,
                'disciplinary_record': 'Clean Record (No disciplinary actions)',
                'key_achievements': [
                    "Led legacy microservices cloud migration improving response latency by 35%.",
                    "Architected automated CI/CD pipelines reducing deployment duration from 4h to 15m.",
                    "Mentored 6 junior software engineers, receiving Excellence in Leadership Recognition.",
                    "Consistently delivered all quarterly engineering objectives within budget."
                ]
            }),
            overall_score=4.7,
            attendance_pct=99.2,
            disciplinary_record='Clean Record (No disciplinary actions)',
            status='REFERENCE_GENERATED'
        )

        appraisal_2 = AppraisalRecord(
            candidate_name='David Miller',
            candidate_email='david.m@ukmail.com',
            job_title='Customer Service Officer',
            department='Customer Relations',
            organization='M&J Enterprise Ltd (UK)',
            start_date='01 March 2019',
            end_date='30 April 2025',
            appraisal_period='2019 - 2025 (Annual Cycles)',
            raw_text="""PERFORMANCE APPRAISAL RECORD (M&J Enterprise Ltd)
Employee Name: David Miller
Job Title: Customer Service Officer
Department: Customer Relations
Employment Start: 01 March 2019
Employment End: 30 April 2025

Overall Performance Score: 3.5 / 5.0 - Meets Performance Standards
Attendance Rate: 95.5% Attendance Rate.
Disciplinary Actions: Clear Record (No formal disciplinary history).

Key Verified Achievements:
• Fulfilled customer service responsibilities across multi-channel helpdesk operations.
• Completed assigned duties in accordance with company service level agreements.
• Maintained satisfactory performance metrics across routine annual reviews.""",
            parsed_json=json.dumps({
                'candidate_name': 'David Miller',
                'organization': 'M&J Enterprise Ltd (UK)',
                'job_title': 'Customer Service Officer',
                'start_date': '01 March 2019',
                'end_date': '30 April 2025',
                'overall_score': 3.5,
                'attendance_pct': 95.5,
                'disciplinary_record': 'Clear Record',
                'key_achievements': [
                    "Fulfilled customer service responsibilities across multi-channel helpdesk operations.",
                    "Completed assigned duties in accordance with company service level agreements.",
                    "Maintained satisfactory performance metrics across routine annual reviews."
                ]
            }),
            overall_score=3.5,
            attendance_pct=95.5,
            disciplinary_record='Clear Record',
            status='PROCESSED'
        )

        appraisal_3 = AppraisalRecord(
            candidate_name='Chris Taylor',
            candidate_email='chris.taylor@mjenterprise.co.uk',
            job_title='Operations Assistant',
            department='Logistics Support',
            organization='M&J Enterprise Ltd (UK)',
            start_date='15 March 2019',
            end_date='20 April 2025',
            appraisal_period='2019 - 2025',
            raw_text="""PERFORMANCE APPRAISAL RECORD (M&J Enterprise Ltd)
Employee Name: Chris Taylor
Job Title: Operations Assistant
Department: Logistics Support
Employment Start: 15 March 2019
Employment End: 20 April 2025

Overall Performance Score: 2.8 / 5.0 - Performance Management Record
Attendance Rate: 89.2% Attendance Rate.
Disciplinary Record: Formal Warning Issued (Attendance & Compliance Procedures Noted).

Key Verified Observations:
• Routine performance evaluations identified areas requiring improvement in attendance and compliance with organizational procedures.
• Participated in standard performance improvement monitoring plan.""",
            parsed_json=json.dumps({
                'candidate_name': 'Chris Taylor',
                'organization': 'M&J Enterprise Ltd (UK)',
                'job_title': 'Operations Assistant',
                'start_date': '15 March 2019',
                'end_date': '20 April 2025',
                'overall_score': 2.8,
                'attendance_pct': 89.2,
                'disciplinary_record': 'Formal Warning (Attendance & Compliance Procedures Noted)',
                'key_achievements': [
                    "Identified areas requiring improvement in attendance and procedure compliance.",
                    "Completed routine performance management review cycles."
                ]
            }),
            overall_score=2.8,
            attendance_pct=89.2,
            disciplinary_record='Formal Warning (Attendance & Compliance Procedures Noted)',
            status='PROCESSED'
        )

        db.session.add_all([appraisal_1, appraisal_2, appraisal_3])
        db.session.commit()

        # 3. Create Reference Letters with QR Codes & SHA-256 Hashes
        qr_folder = app.config['QR_FOLDER']
        pdf_folder = app.config['PDF_FOLDER']
        os.makedirs(qr_folder, exist_ok=True)
        os.makedirs(pdf_folder, exist_ok=True)

        ref_id_1 = "REF-2026-X89F2A"
        summary_text_1 = (
            "TO WHOM IT MAY CONCERN\n\n"
            "RE: OFFICIAL EMPLOYMENT REFERENCE - SARAH JENKINS\n\n"
            "This factual employment reference is issued by M&J Enterprise Ltd (UK) in accordance with UK employment reference guidelines "
            "(ACAS Code of Practice & CIPD Standards) based on documented performance appraisal records.\n\n"
            "1. EMPLOYMENT DETAILS:\n"
            "• Candidate Name: Sarah Jenkins\n"
            "• Job Title: Senior Software Engineer\n"
            "• Dates of Employment: 01 March 2021 to 15 June 2025\n"
            "• Organization: M&J Enterprise Ltd (UK)\n\n"
            "2. OBJECTIVE APPRAISAL EVIDENCE:\n"
            "• Verified Appraisal Rating: 4.7 / 5.0 (Exceeds Expectations)\n"
            "• Recorded Attendance Rate: 99.2%\n"
            "• Disciplinary Status: Clean Record (No disciplinary actions)\n\n"
            "3. KEY VERIFIED ACHIEVEMENTS:\n"
            "• Led legacy microservices cloud migration improving response latency by 35%.\n"
            "• Architected automated CI/CD pipelines reducing deployment duration from 4h to 15m.\n"
            "• Mentored 6 junior software engineers, receiving Excellence in Leadership Recognition.\n"
            "• Consistently delivered all quarterly engineering objectives within budget.\n\n"
            "This document represents a true, accurate, and objective summary derived directly from internal company appraisal records."
        )

        hash_1 = SecurityVerificationEngine.compute_sha256_hash(
            'Sarah Jenkins', 'M&J Enterprise Ltd (UK)', 'Senior Software Engineer',
            '01 March 2021', '15 June 2025', summary_text_1
        )

        base_verify_url = app.config.get('SYSTEM_BASE_URL', 'https://www.nlcsystem.com')
        qr_path_1 = SecurityVerificationEngine.generate_qr_code(
            ref_id_1, f"{base_verify_url}/verify/{ref_id_1}", qr_folder
        )

        ref_letter_1 = ReferenceLetter(
            reference_id=ref_id_1,
            appraisal_id=appraisal_1.id,
            candidate_name='Sarah Jenkins',
            former_employer='M&J Enterprise Ltd (UK)',
            job_title='Senior Software Engineer',
            employment_start='01 March 2021',
            employment_end='15 June 2025',
            overall_rating='4.7 / 5.0 (Exceeds Expectations)',
            attendance_summary='99.2% Verified Attendance',
            key_achievements_json=json.dumps([
                "Led legacy microservices cloud migration improving response latency by 35%.",
                "Architected automated CI/CD pipelines reducing deployment duration from 4h to 15m.",
                "Mentored 6 junior software engineers, receiving Excellence in Leadership Recognition.",
                "Consistently delivered all quarterly engineering objectives within budget."
            ]),
            summary_text=summary_text_1,
            sha256_hash=hash_1,
            qr_code_filename=qr_path_1,
            status='ISSUED'
        )

        db.session.add(ref_letter_1)
        db.session.commit()

        # Generate PDF for Ref 1
        ref_letter_1.pdf_filename = PDFReferenceGenerator.generate_pdf(
            ref_letter_1, os.path.join(qr_folder, qr_path_1), pdf_folder
        )
        db.session.commit()

        # 4. Seed Log
        log_1 = VerificationLog(
            reference_id=ref_id_1,
            verifier_ip='127.0.0.1',
            verifier_org='Company TY Corp (Recruitment)',
            verification_method='QR_CODE_SCAN',
            is_valid=True
        )
        db.session.add(log_1)
        db.session.commit()

        print("Successfully seeded sample appraisal records, reference letters, QR codes, and PDFs!")
