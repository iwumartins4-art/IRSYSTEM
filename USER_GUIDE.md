# Intelligent Employment Reference System (UK NLC Project)
## Comprehensive User Guide & System Manual

Welcome to the **Intelligent Employment Reference System (UK NLC Project)** User Guide. This document provides complete, step-by-step instructions on how to set up, operate, and utilize all features of the system for **HR Administrators**, **Prospective Employers (Verifiers)**, and **Candidates (Employees)**.

---

## 📋 Table of Contents

1. [System Overview & Architecture](#-system-overview--architecture)
2. [Getting Started & Installation](#-getting-started--installation)
3. [User Roles & Default Demo Credentials](#-user-roles--default-demo-credentials)
4. [HR Administrator User Guide](#-hr-administrator-user-guide)
   - [4.1 HR Dashboard Overview & Metrics](#41-hr-dashboard-overview--metrics)
   - [4.2 Auto-Sign Mode Management](#42-auto-sign-mode-management)
   - [4.3 Uploading & Parsing Appraisal Documents (NLP Engine)](#43-uploading--parsing-appraisal-documents-nlp-engine)
   - [4.4 Manually Creating Employee Appraisal Records](#44-manually-creating-employee-appraisal-records)
   - [4.5 Managing Appraisal Records (Edit & Delete)](#45-managing-appraisal-records-edit--delete)
   - [4.6 Reviewing & Issuing Digital Reference Letters](#46-reviewing--issuing-digital-reference-letters)
   - [4.7 SMTP Mail Configuration & Testing](#47-smtp-mail-configuration--testing)
   - [4.8 Account Settings Management](#48-account-settings-management)
5. [Prospective Employer / Verifier User Guide](#-prospective-employer--verifier-user-guide)
   - [5.1 Accessing the Verification Portal](#51-accessing-the-verification-portal)
   - [5.2 Verifying by Reference ID](#52-verifying-by-reference-id)
   - [5.3 Verifying via QR Code Scan](#53-verifying-via-qr-code-scan)
   - [5.4 Understanding Cryptographic Validation & Anti-Tamper Hashes](#54-understanding-cryptographic-validation--anti-tamper-hashes)
   - [5.5 Downloading Verified PDF Reference Letters](#55-downloading-verified-pdf-reference-letters)
6. [Candidate / Employee User Guide](#-candidate--employee-user-guide)
   - [6.1 Candidate Portal Access & Auto-Account Provisioning](#61-candidate-portal-access--auto-account-provisioning)
   - [6.2 Password Reset & Recovery](#62-password-reset--recovery)
   - [6.3 Viewing Personal Appraisal History](#63-viewing-personal-appraisal-history)
   - [6.4 Applying for an Official Reference Letter](#64-applying-for-an-official-reference-letter)
   - [6.5 Tracking Verification Access Logs](#65-tracking-verification-access-logs)
   - [6.6 Downloading PDF Reference Certificates](#66-downloading-pdf-reference-certificates)
7. [API & Endpoints Reference](#-api--endpoints-reference)
8. [Automated Verification & Testing](#-automated-verification--testing)
9. [Troubleshooting & FAQ](#-troubleshooting--faq)

---

## 🌟 1. System Overview & Architecture

The **Intelligent Employment Reference System** is an automated, standardized, and cryptographically secure web platform designed to eliminate subjectivity, delays, and fraud in employment referencing across UK organizations.

### Key Capabilities:
- **ACAS & CIPD Compliance**: Enforces factual, evidence-backed referencing strictly derived from official multi-period performance appraisals.
- **spaCy NLP Parsing Engine**: Extracts unstructured performance metrics, attendance percentages, disciplinary records, job titles, and achievements from uploaded `.pdf`, `.docx`, and `.txt` documents.
- **SHA-256 Anti-Tamper Cryptographic Seals**: Signs every reference letter with a SHA-256 fingerprint. Any modification to text invalidates the cryptographic signature immediately.
- **Dynamic QR Code Seals**: Embeds high-resolution QR codes linking directly to real-time online verification portals.
- **ReportLab PDF Generation**: Automatically generates official PDF reference letter certificates with embedded branding and QR seals.
- **Role-Based Portals**: Tailored interfaces for HR Administrators, Verifiers, and Candidates.

---

## ⚡ 2. Getting Started & Installation

### System Requirements
- **Operating System**: Windows 10/11, macOS, or Linux
- **Python**: Version 3.10 or higher
- **Web Browser**: Chrome, Edge, Firefox, or Safari (Modern ES6 supported)

### Step-by-Step Installation

1. **Open Command Prompt / PowerShell** and navigate to the project folder:
   ```bash
   cd c:\laragon\www\nlcsystem
   ```

2. **Create and Activate Python Virtual Environment**:
   - **Windows**:
     ```powershell
     python -m venv venv
     .\venv\Scripts\Activate.ps1
     ```
   - **Linux/macOS**:
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```

3. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Download spaCy English Language Model**:
   ```bash
   python -m spacy download en_core_web_sm
   ```

5. **Start the Web Application**:
   ```powershell
   .\venv\Scripts\python.exe -u app.py
   ```

6. **Access the Application**:
   Open your browser and navigate to: **[http://localhost:5000](http://localhost:5000)**

---

## 👥 3. User Roles & Default Demo Credentials

The database automatically seeds default demonstration accounts upon initial execution:

| User Role | Username | Default Password | Email Address | Description / Access Level |
| :--- | :--- | :--- | :--- | :--- |
| **HR Administrator** | `hr_admin` | `password123` | `hr@mjenterprise.co.uk` | Full administrative control: appraisal upload, NLP parsing, manual creation, reference issuance, Auto-Sign toggle, SMTP mail settings, account settings. |
| **Prospective Employer** | `verifier_ty` | `password123` | `recruitment@companyty.co.uk` | Public verification portal: reference lookup by ID, QR code scan verification, PDF download. |
| **Candidate (Employee)** | `sarah_j` | `password123` | `sarah.jenkins@ukmail.com` | Candidate portal: view appraisals, apply for references, track verification attempts by verifiers, download reference certificates. |

> 💡 **Quick Demo Login**: The login page at `http://localhost:5000/login` features one-click demo buttons allowing instant login for testing without typing credentials manually.

---

## 🛡️ 4. HR Administrator User Guide

### 4.1 HR Dashboard Overview & Metrics
Upon logging into the HR Portal at `http://localhost:5000/hr-portal`, the top section displays key operational metrics:
- **Total Appraisal Records**: Count of processed performance appraisal documents.
- **Reference Letters Issued**: Total number of active, cryptographically signed reference letters.
- **Employer Verifications**: Total count of verification queries executed by verifiers.
- **Auto-Sign Engine Status**: Indicates whether incoming candidate applications are automatically signed or queued for HR review.

---

### 4.2 Auto-Sign Mode Management
HR Administrators can toggle **Auto-Sign Mode** directly from the top banner of the HR Dashboard:
- **Auto-Sign Mode ACTIVE (ON)**: Reference applications submitted by candidates are instantly processed, cryptographically signed with SHA-256, sealed with a QR code, and converted into PDF reference certificates automatically.
- **Auto-Sign Mode PAUSED (OFF)**: Applications submitted by candidates enter a `PENDING_APPROVAL` queue, requiring explicit HR review and approval prior to issuance.

To toggle:
1. Click the **Toggle Auto-Sign Mode** button on the top right of the dashboard.
2. A confirmation notification will display the updated state.

---

### 4.3 Uploading & Parsing Appraisal Documents (NLP Engine)
HR Administrators can upload existing appraisal documents (`.docx`, `.pdf`, or `.txt`) or paste raw text to run automated NLP entity extraction.

#### Steps to Upload:
1. On the HR Dashboard, locate the **Upload & Parse Appraisal Document** section.
2. Select a `.docx`, `.pdf`, or `.txt` file using the file selector, or paste text directly into the **Raw Appraisal Text** area.
3. Enter candidate name and job title if applicable.
4. Click **Parse Document with spaCy NLP**.
5. The NLP engine will parse:
   - Candidate Name & Job Title
   - Department & Former Employer Organization
   - Employment Period (Start Date - End Date)
   - Verified Performance Rating (e.g. 4.8 / 5.0)
   - Recorded Attendance Percentage (e.g. 99.2%)
   - Disciplinary Status (e.g. Clean Record)
   - Key Achievements
6. A **Draft Reference Letter Preview** will be generated automatically.

---

### 4.4 Manually Creating Employee Appraisal Records
If no physical document exists, HR Administrators can manually create structured employee records:

1. Click **Create Employee Record** in the navigation bar (`http://localhost:5000/hr/create-employee`).
2. Complete the employee form fields:
   - Candidate Full Name & Email Address
   - Job Title, Department, & Former Employer Name
   - Employment Start Date & End Date
   - Appraisal Period (e.g. 2022 - 2025)
   - Overall Performance Score (1.0 to 5.0)
   - Recorded Attendance Percentage (0% to 100%)
   - Disciplinary Record Status
   - Summary Notes / Achievements
3. Click **Create Employee Record**. The record will instantly populate in the HR Appraisal table and be ready for reference issuance.

---

### 4.5 Managing Appraisal Records (Edit & Delete)
From the **Appraisal Records Table** on the HR Dashboard:

- **Viewing Details**: Click **View NLP Data** to review raw text and parsed JSON output.
- **Editing Records**: Click **Edit Record**:
  1. A modal window opens displaying current details.
  2. Update candidate name, job title, department, dates, rating, or disciplinary status.
  3. Click **Save Changes**.
- **Deleting Records**: Click **Delete Record**:
  1. Confirm the deletion prompt.
  2. The appraisal record and any associated draft references will be permanently removed.

---

### 4.6 Reviewing & Issuing Digital Reference Letters
To convert an appraisal record into an official, verifiable reference letter:

1. In the **Appraisal Records Table**, locate the target candidate.
2. Click **Issue Reference Letter**.
3. Review the preview modal showing the extracted details and standardized ACAS summary text.
4. (Optional) Adjust candidate details or add custom achievements in the override fields.
5. Click **Confirm & Issue Reference**.
6. The system executes the following security workflow:
   - Generates a unique Reference Identifier (e.g., `REF-2026-X89F2A`).
   - Computes a SHA-256 cryptographic hash of the content.
   - Renders a high-resolution QR code pointing to `https://www.nlcsystem.com/verify/REF-2026-XXXXXX`.
   - Compiles an official PDF reference letter in `static/pdfs/`.
   - Changes appraisal status to `REFERENCE_GENERATED`.

---

### 4.7 SMTP Mail Configuration & Testing
The system includes built-in email notification capabilities for password resets and reference notifications.

1. Navigate to **Mail Config** in the navigation header (`http://localhost:5000/hr/mail-config`).
2. Configure your SMTP Server settings:
   - **SMTP Host**: e.g., `smtp.gmail.com` or `smtp.office365.com`
   - **SMTP Port**: `587` (TLS) or `465` (SSL)
   - **SMTP Username & Password**: Sender email credentials (or Gmail App Password)
   - **Sender Name & Email**: e.g., `NLC HR Operations` <`hr@mjenterprise.co.uk`>
   - **TLS / SSL Toggles**: Enable TLS or SSL as required by your provider.
3. Click **Save Configuration**.
4. Test the setup by clicking **Send Test Email**, entering a recipient email, and verifying delivery.

---

### 4.8 Account Settings Management
HR Administrators can update their account credentials:

1. Click **Account** in the header (`http://localhost:5000/hr/account`).
2. Update **Email Address**.
3. To change password, enter **Current Password**, **New Password**, and **Confirm New Password**.
4. Click **Update Account Settings**.

---

## 🔍 5. Prospective Employer / Verifier User Guide

### 5.1 Accessing the Verification Portal
Prospective employers can verify reference letters without needing an account.
Navigate to: **[http://localhost:5000/verifier-portal](http://localhost:5000/verifier-portal)**

---

### 5.2 Verifying by Reference ID
1. On the Verifier Portal page, locate the **Reference ID Verification Lookup** input box.
2. Enter the Reference ID printed on the reference letter (e.g., `REF-2026-X89F2A`).
3. Click **Verify Reference**.
4. If authentic, the portal displays:
   - **Authenticity Seal**: ✅ **Cryptographically Validated & Authentic**
   - Candidate Name, Job Title, Dates of Employment, and Issuing Employer.
   - Overall Appraisal Rating & Verified Attendance Rate.
   - SHA-256 Cryptographic Digest fingerprint.
   - Direct link to download the original PDF reference letter.

---

### 5.3 Verifying via QR Code Scan
Every official PDF reference certificate contains a dynamic QR code:
1. Scan the QR code using any smartphone camera or tablet.
2. The URL navigates to `https://www.nlcsystem.com/verify/REF-2026-XXXXXX?qr=1` (or local testing `/verify/REF-2026-XXXXXX`).
3. The verification portal instantly validates the SHA-256 signature and records an audit log entry.

---

### 5.4 Understanding Cryptographic Validation & Anti-Tamper Hashes
The system uses SHA-256 hashing to guarantee document integrity:
- Upon issuance, a 64-character hexadecimal SHA-256 hash is calculated from the exact candidate details, employment dates, and appraisal summary.
- When verified, the verification engine recalculates the hash from the stored database parameters.
- If any character has been altered or tampered with, the recalculation fails, resulting in a ❌ **TAMPERED OR INVALID REFERENCE** warning.

---

### 5.5 Downloading Verified PDF Reference Letters
Verifiers can download an official PDF certificate by clicking **Download Official PDF Certificate** on the verification results card.

---

## 👤 6. Candidate / Employee User Guide

### 6.1 Candidate Portal Access & Auto-Account Provisioning
Candidates can track their references and view verification access logs.

#### Accessing the Portal:
1. Go to `http://localhost:5000/login`.
2. Log in using candidate credentials (e.g., Username: `sarah_j`, Password: `password123`).
3. **Auto-Account Provisioning**: If HR has created an appraisal record for your email address, entering your email address on the login screen automatically provisions your candidate account.

---

### 6.2 Password Reset & Recovery
If a candidate forgets their password:
1. Click **Forgot Password?** on the login screen (`http://localhost:5000/forgot-password`).
2. Enter your candidate email address.
3. Click **Reset Password**.
4. A new secure password will be generated and dispatched to your email address via SMTP (or displayed on screen if offline).

---

### 6.3 Viewing Personal Appraisal History
Upon accessing the **Candidate Portal** (`http://localhost:5000/candidate-portal`):
- View your documented multi-year appraisal records.
- Inspect overall performance scores, attendance metrics, and disciplinary status.

---

### 6.4 Applying for an Official Reference Letter
Candidates can directly apply for reference issuance:
1. In the Candidate Portal, locate the **Request Official Employment Reference** form.
2. Enter the **Target Employer / Organization Name** and **Application Purpose**.
3. Click **Submit Reference Application**.
4. **Auto-Sign Engine Active**: If Auto-Sign mode is ON, your reference certificate is generated immediately and ready for download.
5. **Auto-Sign Engine Paused**: Your request is placed in `PENDING_APPROVAL` status for HR review.

---

### 6.5 Tracking Verification Access Logs
Candidates have complete transparency under UK GDPR guidelines:
- The **Employer Verification Audit Log** table lists every time a prospective employer or verifier accesses your reference letter.
- Displays Verifier IP Address, Access Method (QR Code vs Direct Lookup), Date & Time, and Verification Status.

---

### 6.6 Downloading PDF Reference Certificates
Click **Download Reference PDF** next to any issued reference letter to download the official PDF certificate.

---

## 📡 7. API & Endpoints Reference

| HTTP Method | Route Endpoint | Role Required | Description |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Public | System landing page |
| `GET/POST` | `/login` | Public | User authentication and quick demo login |
| `GET/POST` | `/forgot-password` | Public | Password reset request endpoint |
| `GET` | `/hr-portal` | `HR_ADMIN` | HR Administrator dashboard |
| `POST` | `/api/hr/upload` | `HR_ADMIN` | Upload appraisal document (`.pdf`, `.docx`, `.txt`) & parse NLP |
| `POST` | `/api/hr/create-employee` | `HR_ADMIN` | Manually create employee appraisal record |
| `POST` | `/api/hr/issue-reference` | `HR_ADMIN` | Digitally sign & issue reference letter with SHA-256 & QR code |
| `PUT/POST`| `/api/hr/appraisal/<id>` | `HR_ADMIN` | Update appraisal record details |
| `DELETE` | `/api/hr/appraisal/<id>` | `HR_ADMIN` | Delete appraisal record |
| `POST` | `/api/hr/auto-sign-toggle` | `HR_ADMIN` | Toggle Auto-Sign mode ON/OFF |
| `GET/POST` | `/hr/mail-config` | `HR_ADMIN` | View & update SMTP server settings |
| `POST` | `/api/hr/test-mail` | `HR_ADMIN` | Dispatch test email using saved SMTP settings |
| `POST` | `/api/hr/account` | `HR_ADMIN` | Update HR admin email & password |
| `GET` | `/verifier-portal` | Public | Public verifier portal page |
| `GET` | `/verify/<reference_id>` | Public | Verification landing page (QR code target) |
| `GET` | `/api/verify/<reference_id>`| Public | API lookup & cryptographic validation endpoint |
| `GET` | `/candidate-portal` | `CANDIDATE` | Candidate reference tracking portal |
| `POST` | `/api/candidate/apply-reference`| `CANDIDATE`| Submit candidate reference request |
| `GET` | `/download/pdf/<filename>`| Public | Download generated PDF reference certificate |

---

## 🧪 8. Automated Verification & Testing

The application includes an automated test suite verifying all system components, spaCy NLP extraction, cryptography, and API endpoints.

To run tests:
```powershell
.\venv\Scripts\python.exe test_system.py
```

### Verified Scenarios:
- ✅ Route protection & role-based access control (RBAC)
- ✅ spaCy NLP model entity extraction (Names, Ratings, Attendance)
- ✅ SHA-256 cryptographic anti-tamper validation
- ✅ Database model relationships & auto-seeding
- ✅ Public verification API endpoints

---

## ❓ 9. Troubleshooting & FAQ

### Q1: `ModuleNotFoundError: No module named 'spacy'`
**Solution**: Activate the virtual environment and install dependencies:
```powershell
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python -m spacy download en_core_web_sm
```

### Q2: Port 5000 is already in use
**Solution**: Change the port in `app.py` line 42 from `port=5000` to `port=5001`, or terminate the process using port 5000 in Task Manager.

### Q3: Test email dispatch fails on Mail Config page
**Solution**: Ensure your SMTP credentials are valid. If using Gmail, use an **App Password** instead of your primary account password, and verify TLS port `587` is selected.

### Q4: Candidates cannot see their appraisal records
**Solution**: Ensure the candidate's email address in the appraisal record matches the email address registered on the candidate user account.

---

*Intelligent Employment Reference System (UK NLC Project) Manual — Version 2.0*
