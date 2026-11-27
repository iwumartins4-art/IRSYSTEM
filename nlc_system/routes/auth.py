from functools import wraps
from flask import Blueprint, render_template, request, redirect, url_for, session, flash, jsonify
from nlc_system.models import db, User

auth_bp = Blueprint('auth', __name__)

def login_required(role=None):
    """Decorator to enforce login authentication and optional role-based access control."""
    def decorator(f):
        @wraps(f)
        def decorated_function(*args, **kwargs):
            if 'user_id' not in session:
                if request.is_json or request.path.startswith('/api/'):
                    return jsonify({'success': False, 'message': 'Authentication required. Please log in.'}), 401
                flash('Please log in to access this portal.', 'warning')
                return redirect(url_for('auth.login', next=request.path))
            
            user_role = session.get('role')
            if role and user_role != role:
                # HR_ADMIN has full administrative access
                if user_role != 'HR_ADMIN':
                    if request.is_json or request.path.startswith('/api/'):
                        return jsonify({'success': False, 'message': 'Permission denied. Unauthorized role.'}), 403
                    flash(f'Access restricted. You require {role} permissions to view this section.', 'danger')
                    return redirect(url_for('main.index'))
            
            return f(*args, **kwargs)
        return decorated_function
    return decorator

@auth_bp.route('/login', methods=['GET', 'POST'])
def login():
    """Handles User Login with role selection and quick demo shortcuts."""
    if 'user_id' in session:
        # User already logged in, redirect to next or default portal
        next_page = request.args.get('next')
        if next_page:
            return redirect(next_page)
        role = session.get('role')
        if role == 'HR_ADMIN':
            return redirect('/hr-portal')
        elif role == 'CANDIDATE':
            return redirect('/candidate-portal')
        return redirect('/')

    next_page = request.args.get('next') or request.form.get('next')

    if request.method == 'POST':
        # Check for Quick Demo Login shortcut buttons
        demo_role = request.form.get('demo_role')
        if demo_role:
            user = User.query.filter_by(role=demo_role).first()
            if user:
                session['user_id'] = user.id
                session['username'] = user.username
                session['email'] = user.email
                session['role'] = user.role
                session['organization'] = user.organization or 'NLC System'
                flash(f'Welcome! Logged in as {user.username} ({user.role})', 'success')
                
                if next_page and next_page != 'None':
                    return redirect(next_page)
                if user.role == 'HR_ADMIN':
                    return redirect('/hr-portal')
                elif user.role == 'CANDIDATE':
                    return redirect('/candidate-portal')
                return redirect('/')

        username_or_email = request.form.get('username', '').strip()
        password = request.form.get('password', '').strip()

        if not username_or_email or not password:
            flash('Please enter both username/email and password.', 'danger')
            return render_template('login.html', next=next_page)

        # Lookup user by username or email
        user = User.query.filter(
            (User.username == username_or_email) | (User.email == username_or_email)
        ).first()

        if user and user.check_password(password):
            session['user_id'] = user.id
            session['username'] = user.username
            session['email'] = user.email
            session['role'] = user.role
            session['organization'] = user.organization or 'NLC System'

            flash(f'Successfully logged in as {user.username}!', 'success')
            
            if next_page and next_page != 'None':
                return redirect(next_page)
            
            if user.role == 'HR_ADMIN':
                return redirect('/hr-portal')
            elif user.role == 'CANDIDATE':
                return redirect('/candidate-portal')
            return redirect('/')

        # Check if employee record exists for candidate email
        from nlc_system.models import AppraisalRecord
        appraisal = AppraisalRecord.query.filter(
            AppraisalRecord.candidate_email.ilike(username_or_email)
        ).first()

        if appraisal:
            # Auto-provision candidate user account for existing employee record
            base_username = appraisal.candidate_name.lower().replace(' ', '_')
            existing_user = User.query.filter_by(username=base_username).first()
            username = base_username if not existing_user else f"{base_username}_{appraisal.id}"

            new_candidate = User(
                username=username,
                email=appraisal.candidate_email,
                role='CANDIDATE',
                organization=appraisal.organization
            )
            new_candidate.set_password(password)
            db.session.add(new_candidate)
            db.session.commit()

            session['user_id'] = new_candidate.id
            session['username'] = new_candidate.username
            session['email'] = new_candidate.email
            session['role'] = new_candidate.role
            session['organization'] = new_candidate.organization

            flash(f'Welcome, {appraisal.candidate_name}! Candidate account created and logged in from verified employee record.', 'success')
            if next_page and next_page != 'None':
                return redirect(next_page)
            return redirect('/candidate-portal')

        flash('Invalid username/email or password. Please try again.', 'danger')

    return render_template('login.html', next=next_page)

@auth_bp.route('/logout', methods=['GET', 'POST'])
def logout():
    """Logs out current user and clears session."""
    session.clear()
    flash('You have been logged out successfully.', 'info')
    return redirect(url_for('auth.login'))

@auth_bp.route('/forgot-password', methods=['GET', 'POST'])
def forgot_password():
    """Handles password reset request by verifying email, setting a new password, and sending email notification."""
    import secrets
    import string
    from nlc_system.mail_utils import send_system_email

    if request.method == 'POST':
        email = request.form.get('email', '').strip()
        if not email:
            flash('Please enter your email address.', 'danger')
            return render_template('forgot_password.html')

        user = User.query.filter(User.email.ilike(email)).first()
        
        if not user:
            from nlc_system.models import AppraisalRecord
            appraisal = AppraisalRecord.query.filter(AppraisalRecord.candidate_email.ilike(email)).first()
            if appraisal:
                base_username = appraisal.candidate_name.lower().replace(' ', '_')
                existing_user = User.query.filter_by(username=base_username).first()
                username = base_username if not existing_user else f"{base_username}_{appraisal.id}"

                user = User(
                    username=username,
                    email=appraisal.candidate_email,
                    role='CANDIDATE',
                    organization=appraisal.organization
                )
                db.session.add(user)
                db.session.commit()

        if user:
            # Generate new secure random password
            alphabet = string.ascii_letters + string.digits
            rand_suffix = ''.join(secrets.choice(alphabet) for _ in range(8))
            new_password = f"NLC-{rand_suffix}"

            user.set_password(new_password)
            db.session.commit()

            # Compose reset email
            subject = "Password Reset Notification - NLC Referencing System"
            text_body = (
                f"Hello {user.username},\n\n"
                f"Your password for the Intelligent Employment Reference System has been reset as requested.\n\n"
                f"Your New Temporary Password: {new_password}\n\n"
                f"Please log in at http://localhost:5000/login using this new password.\n\n"
                f"Best regards,\n"
                f"NLC HR Operations Team"
            )
            html_body = f"""
            <div style="font-family: Arial, sans-serif; padding: 20px; color: #1e293b;">
              <h2 style="color: #4f46e5;">Password Reset Notification</h2>
              <p>Hello <strong>{user.username}</strong>,</p>
              <p>Your password for the <strong>NLC Referencing System</strong> has been reset as requested.</p>
              <div style="background: #f1f5f9; padding: 15px; border-radius: 8px; font-family: monospace; font-size: 1.1rem; border: 1px solid #cbd5e1; margin: 15px 0;">
                <strong>New Password:</strong> <span style="color: #059669;">{new_password}</span>
              </div>
              <p><a href="http://localhost:5000/login" style="display: inline-block; background: #4f46e5; color: #fff; text-decoration: none; padding: 10px 20px; border-radius: 6px; font-weight: bold;">Log In Now</a></p>
              <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 20px 0;" />
              <p style="font-size: 0.85rem; color: #64748b;">NLC Intelligent Employment Reference System &bull; UK GDPR Compliant</p>
            </div>
            """

            sent_ok, msg = send_system_email(user.email, subject, text_body, html_body)
            if sent_ok:
                flash(f'Success! A new password has been generated and sent to {user.email}. Please check your inbox to log in.', 'success')
            else:
                flash(f'Password reset successfully for {user.email}! New Password: "{new_password}". ({msg})', 'success')

            return redirect(url_for('auth.login'))
        else:
            flash(f'No account or employee record found matching email "{email}". Please verify your email address.', 'danger')

    return render_template('forgot_password.html')
