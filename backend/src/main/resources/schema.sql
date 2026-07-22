-- Telehealth Pulse MySQL Schema Definition

CREATE DATABASE IF NOT EXISTS telehealth_db;
USE telehealth_db;

-- 1. Users Table
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR(36) PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL, -- 'patient', 'doctor', 'admin'
    phone_number VARCHAR(20),
    profile_picture VARCHAR(500),
    specialty VARCHAR(100),
    clinic_name VARCHAR(200),
    experience VARCHAR(50),
    license_number VARCHAR(100),
    status VARCHAR(20) DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Vitals Table
CREATE TABLE IF NOT EXISTS vitals (
    id VARCHAR(36) PRIMARY KEY,
    temperature DOUBLE,
    blood_pressure_sys INT,
    blood_pressure_dias INT,
    pulse_rate INT,
    pain_scale INT,
    severity VARCHAR(20) -- 'low', 'medium', 'high', 'critical'
);

-- 3. Intake Forms Table
CREATE TABLE IF NOT EXISTS intake_forms (
    id VARCHAR(36) PRIMARY KEY,
    patient_id VARCHAR(36),
    patient_name VARCHAR(200) NOT NULL,
    age INT NOT NULL,
    gender VARCHAR(20) NOT NULL,
    phone_number VARCHAR(20),
    medical_history TEXT,
    symptoms TEXT NOT NULL,
    duration VARCHAR(100),
    vitals_id VARCHAR(36),
    voice_url VARCHAR(500),
    status VARCHAR(20) DEFAULT 'pending', -- 'draft', 'pending', 'reviewed', 'critical'
    triage_result_id VARCHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE SET NULL,
    FOREIGN KEY (vitals_id) REFERENCES vitals(id) ON DELETE SET NULL
);

-- 4. Intake Attachments Table
CREATE TABLE IF NOT EXISTS intake_attachments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    intake_form_id VARCHAR(36) NOT NULL,
    file_url VARCHAR(500) NOT NULL,
    attachment_type VARCHAR(20) NOT NULL, -- 'attachment', 'image'
    FOREIGN KEY (intake_form_id) REFERENCES intake_forms(id) ON DELETE CASCADE
);

-- 5. Triage Results Table
CREATE TABLE IF NOT EXISTS triage_results (
    id VARCHAR(36) PRIMARY KEY,
    intake_form_id VARCHAR(36) NOT NULL,
    urgency_score INT NOT NULL, -- 0 to 100
    severity VARCHAR(20) NOT NULL, -- 'low', 'medium', 'high', 'critical'
    emergency_tier VARCHAR(100),
    suggested_action TEXT,
    confidence_score INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (intake_form_id) REFERENCES intake_forms(id) ON DELETE CASCADE
);

-- 6. Historical Case Matches Table
CREATE TABLE IF NOT EXISTS historical_case_matches (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    triage_result_id VARCHAR(36) NOT NULL,
    case_id VARCHAR(100),
    symptoms TEXT,
    diagnosis TEXT,
    treatment TEXT,
    similarity INT,
    FOREIGN KEY (triage_result_id) REFERENCES triage_results(id) ON DELETE CASCADE
);

-- 7. Triage Recommended Steps Table
CREATE TABLE IF NOT EXISTS triage_recommended_steps (
    triage_result_id VARCHAR(36) NOT NULL,
    step VARCHAR(255) NOT NULL,
    FOREIGN KEY (triage_result_id) REFERENCES triage_results(id) ON DELETE CASCADE
);

-- 8. Triage Risk Indicators Table
CREATE TABLE IF NOT EXISTS triage_risk_indicators (
    triage_result_id VARCHAR(36) NOT NULL,
    indicator VARCHAR(255) NOT NULL,
    FOREIGN KEY (triage_result_id) REFERENCES triage_results(id) ON DELETE CASCADE
);

-- 9. Patient Review Requests Table
CREATE TABLE IF NOT EXISTS patient_review_requests (
    id VARCHAR(36) PRIMARY KEY,
    intake_form_id VARCHAR(36) NOT NULL,
    triage_result_id VARCHAR(36),
    doctor_id VARCHAR(36),
    doctor_notes TEXT,
    prescription TEXT,
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'approved', 'rejected', 'scheduled'
    reviewed_at TIMESTAMP NULL,
    FOREIGN KEY (intake_form_id) REFERENCES intake_forms(id) ON DELETE CASCADE,
    FOREIGN KEY (triage_result_id) REFERENCES triage_results(id) ON DELETE SET NULL,
    FOREIGN KEY (doctor_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 10. Critical Alerts Table
CREATE TABLE IF NOT EXISTS critical_alerts (
    id VARCHAR(36) PRIMARY KEY,
    intake_form_id VARCHAR(36) NOT NULL,
    patient_name VARCHAR(200) NOT NULL,
    age INT,
    urgency_score INT,
    emergency_tier VARCHAR(100),
    symptoms TEXT,
    vitals_summary VARCHAR(255),
    status VARCHAR(20) DEFAULT 'pending', -- 'pending', 'notified', 'assigned'
    sms_sent BOOLEAN DEFAULT FALSE,
    sms_status VARCHAR(20),
    assigned_doctor_id VARCHAR(36),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (intake_form_id) REFERENCES intake_forms(id) ON DELETE CASCADE,
    FOREIGN KEY (assigned_doctor_id) REFERENCES users(id) ON DELETE SET NULL
);

-- 11. Appointments Table
CREATE TABLE IF NOT EXISTS appointments (
    id VARCHAR(36) PRIMARY KEY,
    patient_id VARCHAR(36) NOT NULL,
    patient_name VARCHAR(200) NOT NULL,
    doctor_id VARCHAR(36) NOT NULL,
    doctor_name VARCHAR(200) NOT NULL,
    date_time TIMESTAMP NOT NULL,
    type VARCHAR(20) NOT NULL, -- 'in-person', 'video', 'follow-up'
    status VARCHAR(20) DEFAULT 'upcoming', -- 'upcoming', 'completed', 'cancelled'
    notes TEXT,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 12. Medical History Items Table
CREATE TABLE IF NOT EXISTS medical_history_items (
    id VARCHAR(36) PRIMARY KEY,
    patient_id VARCHAR(36) NOT NULL,
    date DATE NOT NULL,
    type VARCHAR(20) NOT NULL, -- 'visit', 'intake', 'prescription', 'report'
    title VARCHAR(255) NOT NULL,
    description TEXT,
    doctor_name VARCHAR(200),
    notes TEXT,
    FOREIGN KEY (patient_id) REFERENCES users(id) ON DELETE CASCADE
);

-- 13. Audit Logs Table
CREATE TABLE IF NOT EXISTS audit_logs (
    id VARCHAR(36) PRIMARY KEY,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_id VARCHAR(36),
    user_name VARCHAR(200),
    user_role VARCHAR(50),
    action VARCHAR(255) NOT NULL,
    details TEXT,
    ip_address VARCHAR(50)
);

-- 14. Doctor Requests Table
CREATE TABLE IF NOT EXISTS doctor_requests (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    doctor_id VARCHAR(36),
    name VARCHAR(200) NOT NULL,
    specialty VARCHAR(100) NOT NULL,
    experience VARCHAR(50),
    license VARCHAR(100) NOT NULL,
    status VARCHAR(20) DEFAULT 'Pending', -- 'Pending', 'Approved', 'Rejected'
    FOREIGN KEY (doctor_id) REFERENCES users(id) ON DELETE SET NULL
);
