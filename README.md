# Intelligent Employment Reference System (UK NLC Project)

A standardized, objective, and cryptographically verified employment reference generation platform built in Python/Flask. The system processes employee performance appraisal records using Natural Language Processing (NLP), enforces UK ACAS & CIPD reference standards, generates PDF reference letters with embedded QR codes and SHA-256 verification seals, and provides role-based portals for HR Administrators, Prospective Employers (Verifiers), and Candidates.

---

## 📋 Table of Contents

- [User Guide & Documentation](#-user-guide--documentation)
- [Overview](#overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture & Project Structure](#system-architecture--project-structure)
- [Database Schema](#database-schema)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [How to Start & Run the Project](#how-to-start--run-the-project)
- [Default Seed Accounts & Demo Data](#default-seed-accounts--demo-data)
- [Portals & API Endpoints](#portals--api-endpoints)
- [Running System Verification Tests](#running-system-verification-tests)
- [Compliance & Security Features](#compliance--security-features)

---

## 📖 User Guide & Documentation

For complete, step-by-step instructions on how to use every feature of the system across all user roles, please refer to the dedicated **[User Guide & System Manual](file:///c:/laragon/www/nlcsystem/USER_GUIDE.md)** (`USER_GUIDE.md`).

- 🛡️ **[HR Administrator Guide](USER_GUIDE.md#-4-hr-administrator-user-guide)**: Document uploads, spaCy NLP parsing, manual appraisal creation, reference issuance, Auto-Sign toggle, SMTP configuration, and account management.
- 🔍 **[Verifier / Employer Guide](USER_GUIDE.md#-5-prospective-employer--verifier-user-guide)**: Reference ID lookup, dynamic QR code verification, SHA-256 integrity checks, and PDF downloads.
- 👤 **[Candidate Guide](USER_GUIDE.md#-6-candidate--employee-user-guide)**: Viewing appraisals, requesting reference letters, tracking employer verification access logs under UK GDPR.

---

## 🌟 Overview

Traditional employment referencing is often subjective, manual, and prone to fraud or delay. The **NLC Intelligent Employment Reference System** automates and standardizes the creation of official reference letters by extracting objective data directly from internal multi-year appraisal records. 

Every reference letter issued by the system receives a unique reference identifier (e.g., `REF-2026-X89F2A`), a **SHA-256 digital cryptographic hash**, and a **dynamically generated QR code**. Prospective employers can instantly verify the authenticity of a reference letter by scanning the QR code or searching the Reference ID on the verification portal.

---

## ✨ Key Features

1. **Multi-Role Portal Access (RBAC)**:
   - **HR Admin Portal**: Upload and parse appraisal documents (`.docx`, `.pdf`, `.txt`), review NLP extractions, issue official reference letters, manage SMTP settings, and view verification audit logs.
   - **Verifier Portal**: Search reference letters by Reference ID, view cryptographic authenticity status, verify SHA-256 tamper-proof hashes, and download signed PDF reference letters.
   - **Candidate Portal**: View issued reference letters, track verification checks by prospective employers, request updates, and download PDF copies.

2. **spaCy Natural Language Processing (NLP)**:
   - Automated entity extraction from unstructured appraisal documents (`nlc_system/nlp_engine.py`).
   - Extracts employee names, job titles, departments, employment start/end dates, performance scores, attendance rates, disciplinary status, and key achievements.

3. **Anti-Tamper Cryptographic Hash & QR Seal**:
   - Generates a unique SHA-256 fingerprint for every generated summary text (`nlc_system/verification.py`).
   - Generates high-resolution QR codes linking to real-time verification pages.
   - Prevents unauthorized edits or document forgery.

4. **Automated PDF Generation**:
   - Generates formatted, official PDF reference letters using ReportLab (`nlc_system/pdf_generator.py`).
   - Features official branding, structured appraisal breakdown, QR code seal, and SHA-256 hash stamp.

5. **Email Notification Engine**:
   - Configurable SMTP integration (`nlc_system/mail_utils.py`) to notify candidates and HR admins when reference letters are generated or verified.

---

## 🛠️ Technology Stack

- **Backend Framework**: Python 3.x, Flask, Flask-SQLAlchemy, Flask-CORS
- **Database**: SQLite (`nlc_system.db`)
- **Natural Language Processing**: spaCy (`en_core_web_sm`), Regex parser
- **Document Processing**: `python-docx` (Word docs), `pdfplumber` / `pypdf2` (PDFs)
- **PDF & Security**: ReportLab, `qrcode`, `Pillow`, `hashlib` (SHA-256)
- **Frontend**: HTML5, Vanilla CSS3 (Custom Dark & Light Themes), JavaScript (ES6+), FontAwesome Icons

---

## 📁 System Architecture & Project Structure

```
nlcsystem/
├── app.py                      # Application entry point & Flask initialization
├── config.py                   # Configuration settings (DB URI, secret keys, upload paths)
├── requirements.txt            # Python package dependencies
├── test_system.py              # Automated test suite
├── nlc_system.db               # SQLite database instance
├── venv/                       # Virtual environment directory
├── nlc_system/                 # Main core application package
│   ├── __init__.py
│   ├── models.py               # SQLAlchemy Database Models (User, AppraisalRecord, ReferenceLetter, etc.)
│   ├── nlp_engine.py           # spaCy NLP document parser
│   ├── verification.py         # SHA-256 Hash computation & QR Code generator
│   ├── pdf_generator.py        # ReportLab PDF creation engine
│   ├── mail_utils.py           # SMTP Email notification helper
│   ├── sample_data.py          # Automatic DB seed script (users, appraisals, references)
│   └── routes/                 # Modular Blueprint Routes
│       ├── __init__.py
│       ├── main.py             # Landing pages and navigation
│       ├── auth.py             # Login, logout, authentication & password management
│       ├── hr.py               # HR Admin dashboard, file upload, document parsing, reference issuance
│       ├── verifier.py         # Verification portal, ID lookup, QR scan API
│       └── candidate.py        # Candidate portal & reference tracking
├── templates/                  # HTML Jinja templates
│   ├── index.html
│   ├── login.html
│   ├── hr_dashboard.html
│   ├── hr_account.html
│   ├── hr_create_employee.html
│   ├── verifier_portal.html
│   ├── candidate_portal.html
│   ├── reference_letter.html
│   └── verify.html
└── static/                     # Static assets
    ├── css/
    │   └── style.css           # Global stylesheet & design tokens
    ├── js/
    ├── uploads/                # Appraisal document uploads
    ├── qr_codes/               # Generated QR codes (.png)
    └── pdfs/                   # Generated reference letters (.pdf)
```

---

## 🗄️ Database Schema

The database relies on 6 core SQLAlchemy models defined in [`nlc_system/models.py`](file:///c:/laragon/www/nlcsystem/nlc_system/models.py):

| Table Name | Model Class | Description |
| :--- | :--- | :--- |
| `users` | `User` | User accounts with hashed passwords (`HR_ADMIN`, `VERIFIER`, `CANDIDATE`). |
| `appraisal_records` | `AppraisalRecord` | Raw appraisal text, parsed JSON entities, performance score, attendance %, disciplinary records. |
| `reference_letters` | `ReferenceLetter` | Issued reference letters, Reference ID, SHA-256 hash, QR code filename, PDF path, status. |
| `verification_logs` | `VerificationLog` | Audit log recording every verification lookup attempt (IP, verifier org, timestamp, result). |
| `mail_config` | `MailConfig` | SMTP configuration (server, port, TLS/SSL, username, sender email). |
| `system_settings` | `SystemSetting` | Key-value system toggles (e.g. auto-approve mode, ACAS guidelines enforcement). |

---

## ⚙️ Prerequisites

Before running the project, ensure you have:

- **Python**: Version 3.10+ installed on your system.
- **pip**: Python package manager.

---

## 📦 Installation & Setup

1. **Navigate to the Project Directory**:
   ```bash
   cd c:\laragon\www\nlcsystem
   ```

2. **Create and Activate a Virtual Environment** *(if not already created)*:
   - **Windows (PowerShell)**:
     ```powershell
     python -m venv venv
     .\venv\Scripts\Activate.ps1
     ```
   - **Linux / macOS**:
     ```bash
     python3 -m venv venv
     source venv/bin/activate
     ```

3. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

4. **Install spaCy English Language Model**:
   ```bash
   python -m spacy download en_core_web_sm
   ```

---

## 🚀 How to Start & Run the Project

### Running the Development Server

To launch the web application server:

- **Using Virtual Environment Python**:
  ```powershell
  .\venv\Scripts\python.exe -u app.py
  ```

- **Alternative (with activated venv)**:
  ```bash
  python -u app.py
  ```

The server will automatically initialize the database, seed sample demonstration data (if running for the first time), and start listening on:

👉 **[http://localhost:5000](http://localhost:5000)** (or `http://127.0.0.1:5000`)

---

## 🔑 Default Seed Accounts & Demo Data

Upon initial startup, the database is populated with sample accounts for demonstration:

| Role | Username | Password | Email | Access Scope |
| :--- | :--- | :--- | :--- | :--- |
| **HR Administrator** | `hr_admin` | `password123` | `hr@mjenterprise.co.uk` | Full HR Dashboard, upload appraisals, issue references |
| **Verifier (Employer)** | `verifier_ty` | `password123` | `recruitment@companyty.co.uk` | Access Verification Portal, lookup reference IDs |
| **Candidate (Employee)**| `sarah_j` | `password123` | `sarah.jenkins@ukmail.com` | Candidate Portal, view issued references |

### Sample Seeded Reference Letter
- **Sample Reference ID**: `REF-2026-X89F2A` (Sarah Jenkins)
- **Direct Verification URL**: [https://www.nlcsystem.com/verify/REF-2026-X89F2A](https://www.nlcsystem.com/verify/REF-2026-X89F2A) *(Local dev: [http://localhost:5000/verify/REF-2026-X89F2A](http://localhost:5000/verify/REF-2026-X89F2A))*

---

## 🌐 Portals & API Endpoints

### User Portals

- **Landing Page**: `http://localhost:5000/`
- **HR Dashboard**: `http://localhost:5000/hr-portal`
- **Verifier Portal**: `http://localhost:5000/verifier-portal`
- **Candidate Portal**: `http://localhost:5000/candidate-portal`
- **Login Page**: `http://localhost:5000/login`

### Verification & Public API Endpoints

- **Public Reference Verification Page**: `GET /verify/<reference_id>`
- **API Verification Check**: `GET /api/verify/<reference_id>`
- **Parse Appraisal Document API**: `POST /api/hr/parse-appraisal`
- **Generate Reference Letter API**: `POST /api/hr/generate-reference`
- **Download Generated Reference PDF**: `GET /download-pdf/<reference_id>`

---

## 🧪 Running System Verification Tests

The repository includes a comprehensive automated test suite (`test_system.py`) that tests end-to-end functionality including web routes, RBAC protection, spaCy NLP extraction, SHA-256 hash checks, and API endpoints.

To run the test suite:

```powershell
.\venv\Scripts\python.exe test_system.py
```

**Expected Output**:
```
==================================================
   NLC INTELLIGENT EMPLOYMENT REFERENCE SYSTEM   
             SYSTEM VERIFICATION SUITE            
==================================================
[OK] Home Landing Page (/) returned Status 200 OK
[OK] Unauthenticated HR Portal (/hr-portal) correctly redirected to /login (302)
[OK] Authenticated HR Portal (/hr-portal) returned Status 200 OK
[OK] Verification Portal (/verifier-portal) returned Status 200 OK
[OK] Authenticated Candidate Portal (/candidate-portal) returned Status 200 OK
[OK] Seeded Reference Found: REF-2026-X89F2A for Sarah Jenkins
[OK] Verification Page (/verify/REF-2026-X89F2A) returned Status 200 OK
[OK] API Verification (/api/verify/REF-2026-X89F2A) - Cryptographic Hash Validated!
[OK] spaCy NLP Parsing Engine verified: Extracted Jonathan Reed, Rating 4.9/5.0, Attendance 99.5%
[OK] SHA-256 Anti-Tamper Check: Authentic & Untampered
[OK] ALL SYSTEM TESTS COMPLETED SUCCESSFULLY!
```

---

## 🔒 Compliance & Security Features

- **ACAS Code of Practice Compliance**: Enforces factual, true, and objective referencing standards based strictly on documented appraisal records.
- **CIPD Guidelines Alignment**: Provides multi-period appraisal summaries rather than subjective opinions.
- **Cryptographic Anti-Tamper Integrity**: Any modification to candidate details or summary text invalidates the SHA-256 signature immediately.
- **GDPR Data Protection**: Role-based access ensures candidates and verifiers can only view authorized reference data.

---

*Intelligent Employment Reference System — Built for UK NLC Project.*
