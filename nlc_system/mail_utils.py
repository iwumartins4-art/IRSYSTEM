import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from nlc_system.models import db, MailConfig

def get_mail_config():
    """Retrieve existing MailConfig or create default configuration record."""
    config = MailConfig.query.first()
    if not config:
        config = MailConfig(
            smtp_server='smtp.gmail.com',
            smtp_port=587,
            smtp_user='hr.operations@nlc-system.co.uk',
            smtp_password='',
            sender_name='NLC HR Operations',
            sender_email='no-reply@nlc-referencing.co.uk',
            use_tls=True,
            use_ssl=False
        )
        db.session.add(config)
        db.session.commit()
    return config

def send_system_email(to_email, subject, text_content, html_content=None):
    """
    Sends an email using configured SMTP settings stored in DB.
    Returns tuple: (success_boolean, status_message)
    """
    config = get_mail_config()
    
    msg = MIMEMultipart('alternative')
    msg['Subject'] = subject
    msg['From'] = f"{config.sender_name} <{config.sender_email}>"
    msg['To'] = to_email

    msg.attach(MIMEText(text_content, 'plain'))
    if html_content:
        msg.attach(MIMEText(html_content, 'html'))

    if not config.smtp_server or not config.smtp_user:
        return False, "SMTP configuration incomplete."

    try:
        if config.use_ssl:
            server = smtplib.SMTP_SSL(config.smtp_server, config.smtp_port, timeout=5)
        else:
            server = smtplib.SMTP(config.smtp_server, config.smtp_port, timeout=5)
            if config.use_tls:
                server.starttls()

        if config.smtp_user and config.smtp_password:
            server.login(config.smtp_user, config.smtp_password)

        server.sendmail(config.sender_email or config.smtp_user, [to_email], msg.as_string())
        server.quit()
        return True, f"Email dispatched to {to_email} via SMTP ({config.smtp_server}:{config.smtp_port})."
    except Exception as e:
        error_msg = str(e)
        return False, f"SMTP dispatch failed: {error_msg}"
