import os
import docx

def create_sample_docx(filepath):
    doc = docx.Document()

    # Title & Header
    title = doc.add_heading('ANNUAL EMPLOYEE PERFORMANCE APPRAISAL RECORD', level=0)
    title.alignment = docx.enum.text.WD_ALIGN_PARAGRAPH.CENTER

    sub = doc.add_paragraph('M&J Enterprise Ltd (UK) — Human Resources & Performance Audit')
    sub.alignment = docx.enum.text.WD_ALIGN_PARAGRAPH.CENTER

    doc.add_paragraph().paragraph_format.space_after = docx.shared.Pt(12)

    # Employee Information Table
    doc.add_heading('1. EMPLOYEE & APPOINTMENT DETAILS', level=1)
    
    table = doc.add_table(rows=5, cols=2)
    table.style = 'Table Grid'

    data = [
        ("Employee Name:", "Alexander Wright"),
        ("Job Title:", "Lead Cloud Infrastructure Engineer"),
        ("Department:", "Technology & Infrastructure Operations"),
        ("Organization / Employer:", "M&J Enterprise Ltd (UK)"),
        ("Employment Period:", "15 January 2021 to 30 May 2025 (4 Years)")
    ]

    for i, (label, val) in enumerate(data):
        row = table.rows[i]
        cell_0 = row.cells[0]
        cell_1 = row.cells[1]
        
        cell_0.paragraphs[0].add_run(label).bold = True
        cell_1.paragraphs[0].add_run(val)

    doc.add_paragraph().paragraph_format.space_after = docx.shared.Pt(12)

    # Performance Scores & Metrics
    doc.add_heading('2. OBJECTIVE PERFORMANCE METRICS & AUDIT SCORES', level=1)
    
    p = doc.add_paragraph()
    p.add_run("Appraisal Period 1 (2022/2023): ").bold = True
    p.add_run("Overall Performance Score: 4.7 / 5.0 — Exceeds Expectations\n")
    p.add_run("Appraisal Period 2 (2023/2024): ").bold = True
    p.add_run("Overall Performance Score: 4.9 / 5.0 — Outstanding Performance\n")
    p.add_run("Appraisal Period 3 (2024/2025): ").bold = True
    p.add_run("Overall Performance Score: 4.8 / 5.0 — Exceeds Expectations")

    p2 = doc.add_paragraph()
    p2.add_run("Average Multi-Period Appraisal Score: ").bold = True
    p2.add_run("4.8 / 5.0 (Exceeds Expectations)\n")
    p2.add_run("Verified Attendance Rate: ").bold = True
    p2.add_run("99.4% Presence Rate across 4 years of employment.\n")
    p2.add_run("Disciplinary History: ").bold = True
    p2.add_run("Clean Record (No disciplinary warnings or formal actions recorded).")

    doc.add_paragraph().paragraph_format.space_after = docx.shared.Pt(12)

    # Key Achievements
    doc.add_heading('3. VERIFIED KEY ACHIEVEMENTS & RESPONSIBILITIES', level=1)

    achievements = [
        "Architected multi-region AWS cloud infrastructure supporting 1.2 million concurrent active users with 99.99% uptime.",
        "Engineered zero-downtime Kubernetes deployment pipeline reducing software release cycle duration by 60%.",
        "Spearheaded enterprise infrastructure security audit achieving ISO 27001 & SOC 2 Type II compliance accreditation.",
        "Mentored and upskilled a team of 8 junior DevOps engineers, receiving the Annual Corporate Excellence Award.",
        "Optimized cloud computing resource allocation, saving over £180,000 in annual infrastructure hosting expenditure."
    ]

    for ach in achievements:
        doc.add_paragraph(ach, style='List Bullet')

    doc.add_paragraph().paragraph_format.space_after = docx.shared.Pt(12)

    # HR Sign-off
    doc.add_heading('4. AUTHORIZED HR SIGN-OFF & COMPLIANCE STAMP', level=1)
    
    p_sign = doc.add_paragraph()
    p_sign.add_run("Issued By: ").bold = True
    p_sign.add_run("HR Operations Department — M&J Enterprise Ltd (UK)\n")
    p_sign.add_run("Compliance Standard: ").bold = True
    p_sign.add_run("ACAS Code of Practice 2023.1 & UK Employment Law Compliant\n")
    p_sign.add_run("Date of Record Audit: ").bold = True
    p_sign.add_run("22 July 2026")

    doc.save(filepath)
    print(f"Successfully generated DOCX sample: {filepath}")

def create_sample_txt(filepath):
    content = """ANNUAL EMPLOYEE PERFORMANCE APPRAISAL RECORD
M&J Enterprise Ltd (UK) — Human Resources & Performance Audit

1. EMPLOYEE & APPOINTMENT DETAILS
• Employee Name: Alexander Wright
• Job Title: Lead Cloud Infrastructure Engineer
• Department: Technology & Infrastructure Operations
• Organization: M&J Enterprise Ltd (UK)
• Dates of Employment: 15 January 2021 to 30 May 2025

2. OBJECTIVE PERFORMANCE METRICS & AUDIT SCORES
Appraisal Period 1 (2022/2023): Score 4.7 / 5.0 — Exceeds Expectations
Appraisal Period 2 (2023/2024): Score 4.9 / 5.0 — Outstanding Performance
Appraisal Period 3 (2024/2025): Score 4.8 / 5.0 — Exceeds Expectations

Overall Performance Score: 4.8 / 5.0 (Exceeds Expectations)
Verified Attendance Record: 99.4% Presence Rate across 4 years.
Disciplinary Record: Clean Record (No disciplinary warnings or formal actions).

3. VERIFIED KEY ACHIEVEMENTS & RESPONSIBILITIES:
• Architected multi-region AWS cloud infrastructure supporting 1.2 million concurrent active users with 99.99% uptime.
• Engineered zero-downtime Kubernetes deployment pipeline reducing software release cycle duration by 60%.
• Spearheaded enterprise infrastructure security audit achieving ISO 27001 & SOC 2 Type II compliance accreditation.
• Mentored and upskilled a team of 8 junior DevOps engineers, receiving the Annual Corporate Excellence Award.
• Optimized cloud computing resource allocation, saving over £180,000 in annual infrastructure hosting expenditure.

4. AUTHORIZED HR SIGN-OFF
Issued By: HR Operations Department — M&J Enterprise Ltd (UK)
Compliance Standard: ACAS Code of Practice 2023.1 & UK Employment Law Compliant
Date: 22 July 2026
"""
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Successfully generated TXT sample: {filepath}")

if __name__ == '__main__':
    base_dir = os.path.dirname(__file__)
    create_sample_docx(os.path.join(base_dir, 'Sample_Appraisal_Record.docx'))
    create_sample_txt(os.path.join(base_dir, 'Sample_Appraisal_Record.txt'))
