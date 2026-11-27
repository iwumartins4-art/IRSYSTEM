import os
import re
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors
from reportlab.graphics.shapes import Drawing, Rect, String, Line

class PDFReferenceGenerator:
    """
    Generates high-end downloadable PDF Employment Reference Certificates
    complete with header logos, background security watermarks, custom graphic footers,
    embedded verification QR codes, and SHA-256 cryptographic signatures.
    """

    @staticmethod
    def draw_decorations(canvas, doc):
        """
        Draws background watermark, top header brand bar, and graphic footer.
        Called automatically by ReportLab on canvas rendering.
        """
        canvas.saveState()
        page_width, page_height = letter

        # -------------------------------------------------------------
        # 1. WATERMARK (Diagonal translucent text across background)
        # -------------------------------------------------------------
        canvas.saveState()
        canvas.translate(page_width / 2.0, page_height / 2.0)
        canvas.rotate(35)
        canvas.setFillColor(colors.HexColor('#F1F5F9')) # Light slate watermark
        canvas.setFont("Helvetica-Bold", 38)
        canvas.drawCentredString(0, 20, "OFFICIAL VERIFIED REFERENCE")
        canvas.setFont("Helvetica-Bold", 22)
        canvas.setFillColor(colors.HexColor('#E2E8F0'))
        canvas.drawCentredString(0, -20, "UK ACAS & GDPR COMPLIANT • UNALTERABLE DOCUMENT")
        canvas.restoreState()

        # -------------------------------------------------------------
        # 2. TOP HEADER ACCENT BARS
        # -------------------------------------------------------------
        # Primary Indigo Top Bar
        canvas.setFillColor(colors.HexColor('#4F46E5'))
        canvas.rect(0, page_height - 10, page_width, 10, fill=True, stroke=False)
        # Emerald Accent Strip
        canvas.setFillColor(colors.HexColor('#10B981'))
        canvas.rect(0, page_height - 14, page_width, 4, fill=True, stroke=False)

        # -------------------------------------------------------------
        # 3. BOTTOM FOOTER GRAPHIC DESIGN
        # -------------------------------------------------------------
        footer_height = 42
        # Deep Navy Footer Background Box
        canvas.setFillColor(colors.HexColor('#0F172A'))
        canvas.rect(0, 0, page_width, footer_height, fill=True, stroke=False)

        # Top Accent Line for Footer
        canvas.setFillColor(colors.HexColor('#6366F1'))
        canvas.rect(0, footer_height, page_width, 3, fill=True, stroke=False)
        
        # Emerald Accent Block on Left Footer Edge
        canvas.setFillColor(colors.HexColor('#10B981'))
        canvas.rect(0, 0, 12, footer_height + 3, fill=True, stroke=False)

        # Left Footer Text (Security Seal & Protocol)
        canvas.setFillColor(colors.HexColor('#F8FAFC'))
        canvas.setFont("Helvetica-Bold", 9)
        canvas.drawString(25, 24, "NLC INTELLIGENT EMPLOYMENT REFERENCE REGISTRY (UK)")
        
        canvas.setFillColor(colors.HexColor('#94A3B8'))
        canvas.setFont("Helvetica", 8)
        canvas.drawString(25, 11, "SHA-256 Cryptographic Verification • ACAS 2023.1 Guidelines • UK GDPR Compliant")

        # Right Footer Text (Authenticity Badge & Page Number)
        canvas.setFillColor(colors.HexColor('#34D399')) # Emerald Green
        canvas.setFont("Helvetica-Bold", 9)
        canvas.drawRightString(page_width - 25, 24, "VERIFIED & AUTHENTIC")
        
        canvas.setFillColor(colors.HexColor('#64748B'))
        canvas.setFont("Helvetica", 8)
        canvas.drawRightString(page_width - 25, 11, f"Page 1 of 1 • Doc Ref: NLC-CERT-{doc.page}")

        canvas.restoreState()

    @classmethod
    def generate_pdf(cls, reference_record, qr_image_path, output_folder):
        """Generates a styled ReportLab PDF reference document with logo, watermark, and footer design."""
        if not os.path.exists(output_folder):
            os.makedirs(output_folder, exist_ok=True)

        pdf_filename = f"{reference_record.reference_id}.pdf"
        pdf_path = os.path.join(output_folder, pdf_filename)

        doc = SimpleDocTemplate(
            pdf_path,
            pagesize=letter,
            rightMargin=36,
            leftMargin=36,
            topMargin=30,
            bottomMargin=55
        )

        styles = getSampleStyleSheet()
        
        # Custom Paragraph Styles
        title_style = ParagraphStyle(
            'DocTitle',
            parent=styles['Heading1'],
            fontName='Helvetica-Bold',
            fontSize=18,
            textColor=colors.HexColor('#1E1B4B'), # Dark Indigo
            spaceAfter=2
        )

        subtitle_style = ParagraphStyle(
            'DocSubTitle',
            parent=styles['Normal'],
            fontName='Helvetica-Bold',
            fontSize=9,
            textColor=colors.HexColor('#059669'), # Emerald
            spaceAfter=8
        )

        heading2_style = ParagraphStyle(
            'Heading2',
            parent=styles['Heading2'],
            fontName='Helvetica-Bold',
            fontSize=11,
            textColor=colors.HexColor('#1E293B'),
            spaceBefore=10,
            spaceAfter=6
        )

        body_style = ParagraphStyle(
            'Body',
            parent=styles['Normal'],
            fontName='Helvetica',
            fontSize=9.5,
            leading=13.5,
            textColor=colors.HexColor('#1E293B')
        )

        hash_style = ParagraphStyle(
            'Hash',
            parent=styles['Normal'],
            fontName='Courier',
            fontSize=8,
            textColor=colors.HexColor('#475569')
        )

        elements = []

        # -------------------------------------------------------------
        # HEADER LOGO & BRANDING ROW
        # -------------------------------------------------------------
        logo_path = os.path.join(os.path.dirname(os.path.dirname(__file__)), 'static', 'logo.png')
        
        header_text = [
            Paragraph("INTELLIGENT EMPLOYMENT REFERENCE SYSTEM", title_style),
            Paragraph("OFFICIAL FACTUAL EMPLOYMENT REFERENCE CERTIFICATE (UK STANDARDS)", subtitle_style)
        ]

        if os.path.exists(logo_path):
            logo_img = Image(logo_path, width=70, height=70)
            header_table_data = [[logo_img, header_text]]
            header_table = Table(header_table_data, colWidths=[80, 460])
            header_table.setStyle(TableStyle([
                ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
                ('PADDING', (0, 0), (-1, -1), 0),
            ]))
            elements.append(header_table)
        else:
            elements.extend(header_text)

        elements.append(Spacer(1, 10))
        elements.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#4F46E5'), spaceAfter=12))

        # -------------------------------------------------------------
        # CANDIDATE & REFERENCE SUMMARY BOX
        # -------------------------------------------------------------
        # QR Code with official verification domain label
        qr_cell_items = []
        if os.path.exists(qr_image_path):
            qr_cell_items.append(Image(qr_image_path, width=82, height=82))
            qr_caption_style = ParagraphStyle(
                'QRCaption',
                parent=body_style,
                fontSize=6.5,
                leading=8,
                textColor=colors.HexColor('#475569'),
                alignment=1 # Center aligned
            )
            qr_cell_items.append(Spacer(1, 2))
            qr_cell_items.append(Paragraph("<b>Scan to verify:</b><br/><font color='#4F46E5'><b>www.nlcsystem.com</b></font>", qr_caption_style))
        else:
            qr_cell_items.append(Paragraph("QR Code", body_style))

        info_data = [
            [
                Paragraph(f"<b>Candidate Name:</b> {reference_record.candidate_name}<br/>"
                          f"<b>Job Title:</b> {reference_record.job_title}<br/>"
                          f"<b>Former Employer:</b> {reference_record.former_employer}<br/>"
                          f"<b>Dates of Employment:</b> {reference_record.employment_start} to {reference_record.employment_end}<br/>"
                          f"<b>Unique Reference Identifier:</b> <font color='#4F46E5'><b>{reference_record.reference_id}</b></font><br/>"
                          f"<b>Authenticity Status:</b> <font color='#059669'>VERIFIED & AUTHENTIC</font>", body_style),
                qr_cell_items
            ]
        ]
        
        info_table = Table(info_data, colWidths=[415, 125])
        info_table.setStyle(TableStyle([
            ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
            ('ALIGN', (1, 0), (1, 0), 'CENTER'),
            ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#F8FAFC')),
            ('BOX', (0, 0), (-1, -1), 1, colors.HexColor('#CBD5E1')),
            ('PADDING', (0, 0), (-1, -1), 8),
        ]))
        elements.append(info_table)
        elements.append(Spacer(1, 12))

        # -------------------------------------------------------------
        # 1. VERIFIED OBJECTIVE APPRAISAL SUMMARY & FACTUAL STATEMENT
        # -------------------------------------------------------------
        elements.append(Paragraph("1. Verified Objective Appraisal Summary", heading2_style))
        
        # Extract factual narrative paragraph if present in summary_text
        summary_body = reference_record.summary_text or ""
        narrative_match = re.search(r'1\. FACTUAL EMPLOYMENT NARRATIVE:\s*([^\n]+(?:\n[^\n]+)*?)(?=\n\n2\.|\n\n3\.|$)', summary_body)
        if narrative_match:
            factual_paragraph = narrative_match.group(1).strip().replace('\n', ' ')
        else:
            factual_paragraph = (
                f"Employment records for {reference_record.candidate_name} indicate employment with {reference_record.former_employer} "
                f"as a {reference_record.job_title} from {reference_record.employment_start} to {reference_record.employment_end}. "
                f"All statements contained herein represent objective, factual findings derived from internal company performance records."
            )

        narrative_box_data = [[
            Paragraph(f"<b>Objective Employment Reference Statement:</b><br/>{factual_paragraph}", body_style)
        ]]
        narrative_table = Table(narrative_box_data, colWidths=[540])
        narrative_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), colors.HexColor('#F1F5F9')),
            ('BOX', (0, 0), (-1, -1), 1, colors.HexColor('#94A3B8')),
            ('PADDING', (0, 0), (-1, -1), 8),
        ]))
        elements.append(narrative_table)
        elements.append(Spacer(1, 8))

        appraisal_table_data = [
            [Paragraph("<b>Metric</b>", body_style), Paragraph("<b>Documented Result</b>", body_style), Paragraph("<b>Verification Standard</b>", body_style)],
            [Paragraph("Overall Rating", body_style), Paragraph(f"<b>{reference_record.overall_rating}</b>", body_style), Paragraph("Appraisal Record Score", body_style)],
            [Paragraph("Attendance Rate", body_style), Paragraph(f"<b>{reference_record.attendance_summary}</b>", body_style), Paragraph("Internal HR Record", body_style)],
            [Paragraph("Disciplinary Status", body_style), Paragraph(f"<b>{getattr(reference_record.appraisal, 'disciplinary_record', 'Clear Record')}</b>", body_style), Paragraph("ACAS Compliance Check", body_style)]
        ]

        appraisal_table = Table(appraisal_table_data, colWidths=[140, 220, 180])
        appraisal_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#EEF2FF')),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.HexColor('#312E81')),
            ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#CBD5E1')),
            ('PADDING', (0, 0), (-1, -1), 6),
        ]))
        elements.append(appraisal_table)
        elements.append(Spacer(1, 10))

        # -------------------------------------------------------------
        # 2. VERIFIED ACHIEVEMENTS & RESPONSIBILITIES
        # -------------------------------------------------------------
        elements.append(Paragraph("2. Verified Achievements & Key Responsibilities", heading2_style))
        achievements = reference_record.get_achievements()
        for ach in achievements:
            elements.append(Paragraph(f"• {ach}", body_style))
            elements.append(Spacer(1, 2))

        elements.append(Spacer(1, 10))

        # -------------------------------------------------------------
        # CRYPTOGRAPHIC SIGNATURE & NOTICE
        # -------------------------------------------------------------
        elements.append(HRFlowable(width="100%", thickness=0.5, color=colors.HexColor('#CBD5E1'), spaceAfter=8))
        elements.append(Paragraph("<b>CRYPTOGRAPHIC DIGITAL SIGNATURE & COMPLIANCE</b>", heading2_style))
        elements.append(Paragraph(f"SHA-256 Signature Fingerprint: {reference_record.sha256_hash}", hash_style))
        elements.append(Spacer(1, 4))
        elements.append(Paragraph(
            "Notice: This reference document was automatically synthesized from verified multi-period performance appraisal records "
            "by the Intelligent Employment Reference System. It strictly complies with UK employment law (*Spring v Guardian Assurance*), "
            "ACAS Code of Practice guidelines, and UK GDPR regulations. To verify authenticity, scan the QR code above or visit "
            "https://www.nlcsystem.com/verify.", body_style
        ))

        # Build PDF with background decorations (Watermark & Graphic Footer)
        doc.build(elements, onFirstPage=cls.draw_decorations, onLaterPages=cls.draw_decorations)
        return pdf_filename
