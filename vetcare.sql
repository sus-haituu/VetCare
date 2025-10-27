-- VetCare Database Schema
-- Database: vetcare_db
-- Created: October 27, 2025
-- Description: Complete database structure for VetCare AI-powered veterinary platform

-- Create Database
CREATE DATABASE IF NOT EXISTS vetcare_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vetcare_db;

-- =====================================================
-- 1. USERS TABLE
-- =====================================================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    role ENUM('user', 'doctor', 'admin') DEFAULT 'user',
    profile_image VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    email_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 2. PETS TABLE
-- =====================================================
CREATE TABLE pets (
    pet_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    pet_name VARCHAR(100) NOT NULL,
    species VARCHAR(50) NOT NULL COMMENT 'dog, cat, bird, etc.',
    breed VARCHAR(100),
    date_of_birth DATE,
    age INT GENERATED ALWAYS AS (TIMESTAMPDIFF(YEAR, date_of_birth, CURDATE())) STORED,
    sex ENUM('male', 'female', 'unknown') DEFAULT 'unknown',
    neutered BOOLEAN DEFAULT FALSE,
    weight DECIMAL(6,2) COMMENT 'in kilograms',
    activity_level ENUM('low', 'moderate', 'high') DEFAULT 'moderate',
    allergies TEXT COMMENT 'JSON array of allergies',
    medical_conditions TEXT COMMENT 'JSON array of conditions',
    microchip_number VARCHAR(50),
    pet_image VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_species (species)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 3. APPOINTMENTS TABLE
-- =====================================================
CREATE TABLE appointments (
    appointment_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    pet_id INT NOT NULL,
    doctor_id INT COMMENT 'References users table where role=doctor',
    vet_name VARCHAR(100),
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    duration INT DEFAULT 30 COMMENT 'in minutes',
    appointment_type ENUM('checkup', 'vaccination', 'emergency', 'surgery', 'consultation', 'grooming') DEFAULT 'checkup',
    notes TEXT,
    symptoms TEXT,
    status ENUM('pending', 'confirmed', 'completed', 'cancelled', 'no-show') DEFAULT 'pending',
    reminder_sent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (pet_id) REFERENCES pets(pet_id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_pet_id (pet_id),
    INDEX idx_doctor_id (doctor_id),
    INDEX idx_date (appointment_date),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 4. HEALTH TRACKER TABLE
-- =====================================================
CREATE TABLE health_tracker (
    tracker_id INT AUTO_INCREMENT PRIMARY KEY,
    pet_id INT NOT NULL,
    log_date DATE NOT NULL,
    log_time TIME DEFAULT CURRENT_TIME,
    weight DECIMAL(6,2) COMMENT 'in kilograms',
    appetite ENUM('none', 'reduced', 'normal', 'increased') DEFAULT 'normal',
    stool ENUM('normal', 'diarrhea', 'constipation', 'bloody') DEFAULT 'normal',
    urination ENUM('normal', 'frequent', 'reduced', 'difficult') DEFAULT 'normal',
    behavior ENUM('normal', 'lethargic', 'aggressive', 'anxious', 'hyperactive') DEFAULT 'normal',
    symptoms TEXT COMMENT 'JSON array of symptoms',
    notes TEXT,
    health_score INT DEFAULT 85 COMMENT '0-100 scale',
    temperature DECIMAL(4,2) COMMENT 'in Celsius',
    heart_rate INT COMMENT 'beats per minute',
    respiratory_rate INT COMMENT 'breaths per minute',
    photos TEXT COMMENT 'JSON array of photo URLs',
    ai_analysis TEXT COMMENT 'AI-generated insights',
    urgency_level ENUM('LOW', 'MONITOR', 'URGENT') DEFAULT 'LOW',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (pet_id) REFERENCES pets(pet_id) ON DELETE CASCADE,
    INDEX idx_pet_id (pet_id),
    INDEX idx_log_date (log_date),
    INDEX idx_urgency (urgency_level)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 5. DIET PLANS TABLE
-- =====================================================
CREATE TABLE diet_plans (
    diet_id INT AUTO_INCREMENT PRIMARY KEY,
    pet_id INT NOT NULL,
    plan_name VARCHAR(100),
    season ENUM('spring', 'summer', 'autumn', 'winter') NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE,
    daily_calories INT NOT NULL,
    meals TEXT NOT NULL COMMENT 'JSON array of meal objects',
    recommendations TEXT COMMENT 'JSON array of recommendations',
    care_notes TEXT,
    shopping_list TEXT COMMENT 'JSON array of items',
    created_by ENUM('ai', 'vet', 'user') DEFAULT 'ai',
    vet_approved BOOLEAN DEFAULT FALSE,
    vet_approved_by INT COMMENT 'References users table where role=doctor',
    vet_approved_at TIMESTAMP NULL,
    vet_notes TEXT,
    status ENUM('active', 'inactive', 'pending_approval') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (pet_id) REFERENCES pets(pet_id) ON DELETE CASCADE,
    FOREIGN KEY (vet_approved_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_pet_id (pet_id),
    INDEX idx_season (season),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 6. AI CHAT HISTORY TABLE
-- =====================================================
CREATE TABLE ai_chat_history (
    chat_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    pet_id INT,
    session_id VARCHAR(100) NOT NULL,
    message_role ENUM('user', 'assistant', 'system') NOT NULL,
    message_content TEXT NOT NULL,
    message_type ENUM('chat', 'triage', 'diet', 'general') DEFAULT 'chat',
    ai_model VARCHAR(50) DEFAULT 'gpt-4',
    tokens_used INT,
    confidence_score DECIMAL(5,2) COMMENT '0-100',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (pet_id) REFERENCES pets(pet_id) ON DELETE SET NULL,
    INDEX idx_user_id (user_id),
    INDEX idx_pet_id (pet_id),
    INDEX idx_session_id (session_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 7. VACCINATIONS TABLE
-- =====================================================
CREATE TABLE vaccinations (
    vaccination_id INT AUTO_INCREMENT PRIMARY KEY,
    pet_id INT NOT NULL,
    vaccine_name VARCHAR(100) NOT NULL,
    vaccination_date DATE NOT NULL,
    next_due_date DATE,
    administered_by VARCHAR(100),
    batch_number VARCHAR(50),
    notes TEXT,
    reminder_sent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (pet_id) REFERENCES pets(pet_id) ON DELETE CASCADE,
    INDEX idx_pet_id (pet_id),
    INDEX idx_next_due_date (next_due_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 8. MEDICATIONS TABLE
-- =====================================================
CREATE TABLE medications (
    medication_id INT AUTO_INCREMENT PRIMARY KEY,
    pet_id INT NOT NULL,
    medication_name VARCHAR(100) NOT NULL,
    dosage VARCHAR(50),
    frequency VARCHAR(50) COMMENT 'e.g., twice daily, once weekly',
    start_date DATE NOT NULL,
    end_date DATE,
    prescribed_by VARCHAR(100),
    purpose TEXT,
    side_effects TEXT,
    notes TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (pet_id) REFERENCES pets(pet_id) ON DELETE CASCADE,
    INDEX idx_pet_id (pet_id),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 9. REMINDERS TABLE
-- =====================================================
CREATE TABLE reminders (
    reminder_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    pet_id INT,
    reminder_type ENUM('vaccination', 'medication', 'appointment', 'grooming', 'checkup', 'custom') NOT NULL,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    reminder_date DATE NOT NULL,
    reminder_time TIME,
    priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
    status ENUM('pending', 'sent', 'completed', 'dismissed') DEFAULT 'pending',
    notification_sent BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (pet_id) REFERENCES pets(pet_id) ON DELETE CASCADE,
    INDEX idx_user_id (user_id),
    INDEX idx_pet_id (pet_id),
    INDEX idx_reminder_date (reminder_date),
    INDEX idx_status (status)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 10. MEDICAL RECORDS TABLE
-- =====================================================
CREATE TABLE medical_records (
    record_id INT AUTO_INCREMENT PRIMARY KEY,
    pet_id INT NOT NULL,
    appointment_id INT,
    record_type ENUM('diagnosis', 'treatment', 'surgery', 'lab_result', 'xray', 'other') NOT NULL,
    record_date DATE NOT NULL,
    diagnosis TEXT,
    treatment TEXT,
    prescription TEXT,
    lab_results TEXT,
    files TEXT COMMENT 'JSON array of file URLs',
    doctor_name VARCHAR(100),
    doctor_id INT,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (pet_id) REFERENCES pets(pet_id) ON DELETE CASCADE,
    FOREIGN KEY (appointment_id) REFERENCES appointments(appointment_id) ON DELETE SET NULL,
    FOREIGN KEY (doctor_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_pet_id (pet_id),
    INDEX idx_record_date (record_date),
    INDEX idx_record_type (record_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 11. AI TRIAGE RESULTS TABLE
-- =====================================================
CREATE TABLE ai_triage_results (
    triage_id INT AUTO_INCREMENT PRIMARY KEY,
    pet_id INT NOT NULL,
    tracker_id INT,
    urgency_level ENUM('LOW', 'MONITOR', 'URGENT') NOT NULL,
    confidence_score DECIMAL(5,2) NOT NULL COMMENT '0-100',
    actions TEXT NOT NULL COMMENT 'JSON array of recommended actions',
    vet_visit_recommended BOOLEAN DEFAULT FALSE,
    timeframe VARCHAR(100),
    reasoning TEXT,
    red_flags TEXT COMMENT 'JSON array of red flags',
    ai_model VARCHAR(50) DEFAULT 'gpt-4',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (pet_id) REFERENCES pets(pet_id) ON DELETE CASCADE,
    FOREIGN KEY (tracker_id) REFERENCES health_tracker(tracker_id) ON DELETE SET NULL,
    INDEX idx_pet_id (pet_id),
    INDEX idx_urgency (urgency_level),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 12. SYSTEM SETTINGS TABLE
-- =====================================================
CREATE TABLE system_settings (
    setting_id INT AUTO_INCREMENT PRIMARY KEY,
    setting_key VARCHAR(100) UNIQUE NOT NULL,
    setting_value TEXT,
    setting_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string',
    description TEXT,
    is_public BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- INSERT DEFAULT DATA
-- =====================================================

-- Default Admin User (password: admin123 - hashed with bcrypt)
INSERT INTO users (name, email, password, role, email_verified) VALUES
('Admin User', 'admin@vetcare.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', TRUE),
('Dr. Sarah Mitchell', 'sarah.mitchell@vetcare.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'doctor', TRUE),
('Dr. James Cooper', 'james.cooper@vetcare.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'doctor', TRUE);

-- System Settings
INSERT INTO system_settings (setting_key, setting_value, setting_type, description, is_public) VALUES
('app_name', 'VetCare', 'string', 'Application name', TRUE),
('app_version', '1.0.0', 'string', 'Application version', TRUE),
('ai_enabled', 'true', 'boolean', 'Enable AI features', FALSE),
('ai_model', 'gpt-4', 'string', 'Default AI model', FALSE),
('max_pets_per_user', '10', 'number', 'Maximum pets per user', FALSE),
('appointment_duration', '30', 'number', 'Default appointment duration in minutes', FALSE),
('emergency_contact', '+1-234-567-8900', 'string', 'Emergency contact number', TRUE);

-- =====================================================
-- CREATE VIEWS FOR COMMON QUERIES
-- =====================================================

-- View: Active Pets with Owner Info
CREATE VIEW v_active_pets AS
SELECT 
    p.pet_id,
    p.pet_name,
    p.species,
    p.breed,
    p.age,
    p.weight,
    u.id as owner_id,
    u.name as owner_name,
    u.email as owner_email,
    u.phone as owner_phone
FROM pets p
JOIN users u ON p.user_id = u.id
WHERE p.is_active = TRUE AND u.is_active = TRUE;

-- View: Upcoming Appointments
CREATE VIEW v_upcoming_appointments AS
SELECT 
    a.appointment_id,
    a.appointment_date,
    a.appointment_time,
    a.appointment_type,
    a.status,
    p.pet_name,
    p.species,
    u.name as owner_name,
    u.email as owner_email,
    u.phone as owner_phone,
    d.name as doctor_name
FROM appointments a
JOIN pets p ON a.pet_id = p.pet_id
JOIN users u ON a.user_id = u.id
LEFT JOIN users d ON a.doctor_id = d.id
WHERE a.appointment_date >= CURDATE() 
AND a.status IN ('pending', 'confirmed')
ORDER BY a.appointment_date, a.appointment_time;

-- View: Recent Health Logs
CREATE VIEW v_recent_health_logs AS
SELECT 
    h.tracker_id,
    h.log_date,
    h.weight,
    h.appetite,
    h.behavior,
    h.health_score,
    h.urgency_level,
    p.pet_id,
    p.pet_name,
    p.species,
    u.id as owner_id,
    u.name as owner_name
FROM health_tracker h
JOIN pets p ON h.pet_id = p.pet_id
JOIN users u ON p.user_id = u.id
WHERE h.log_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
ORDER BY h.log_date DESC;

-- View: Active Diet Plans
CREATE VIEW v_active_diet_plans AS
SELECT 
    d.diet_id,
    d.plan_name,
    d.season,
    d.daily_calories,
    d.vet_approved,
    d.status,
    p.pet_id,
    p.pet_name,
    p.species,
    p.breed,
    u.id as owner_id,
    u.name as owner_name
FROM diet_plans d
JOIN pets p ON d.pet_id = p.pet_id
JOIN users u ON p.user_id = u.id
WHERE d.status = 'active'
AND (d.end_date IS NULL OR d.end_date >= CURDATE());

-- =====================================================
-- CREATE STORED PROCEDURES
-- =====================================================

DELIMITER //

-- Procedure: Calculate Pet Health Score
CREATE PROCEDURE sp_calculate_health_score(IN p_pet_id INT)
BEGIN
    DECLARE v_score INT DEFAULT 100;
    DECLARE v_recent_logs INT;
    
    -- Get count of recent logs with issues
    SELECT COUNT(*) INTO v_recent_logs
    FROM health_tracker
    WHERE pet_id = p_pet_id
    AND log_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY);
    
    IF v_recent_logs > 0 THEN
        -- Deduct points for various issues
        SELECT 100 - 
            (SUM(CASE WHEN appetite IN ('reduced', 'none') THEN 5 ELSE 0 END) +
             SUM(CASE WHEN stool != 'normal' THEN 8 ELSE 0 END) +
             SUM(CASE WHEN behavior IN ('lethargic', 'aggressive') THEN 7 ELSE 0 END) +
             SUM(CASE WHEN urgency_level = 'URGENT' THEN 20 WHEN urgency_level = 'MONITOR' THEN 10 ELSE 0 END))
        INTO v_score
        FROM health_tracker
        WHERE pet_id = p_pet_id
        AND log_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY);
    END IF;
    
    -- Ensure score is between 0 and 100
    IF v_score < 0 THEN SET v_score = 0; END IF;
    IF v_score > 100 THEN SET v_score = 100; END IF;
    
    SELECT v_score as health_score;
END //

-- Procedure: Get Pet Dashboard Summary
CREATE PROCEDURE sp_get_pet_dashboard(IN p_pet_id INT)
BEGIN
    -- Basic pet info
    SELECT * FROM pets WHERE pet_id = p_pet_id;
    
    -- Recent health logs (last 7 days)
    SELECT * FROM health_tracker 
    WHERE pet_id = p_pet_id 
    AND log_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
    ORDER BY log_date DESC;
    
    -- Active diet plan
    SELECT * FROM diet_plans 
    WHERE pet_id = p_pet_id 
    AND status = 'active'
    ORDER BY created_at DESC LIMIT 1;
    
    -- Upcoming appointments
    SELECT * FROM appointments 
    WHERE pet_id = p_pet_id 
    AND appointment_date >= CURDATE()
    AND status IN ('pending', 'confirmed')
    ORDER BY appointment_date, appointment_time LIMIT 5;
    
    -- Upcoming vaccinations
    SELECT * FROM vaccinations 
    WHERE pet_id = p_pet_id 
    AND next_due_date >= CURDATE()
    ORDER BY next_due_date LIMIT 5;
END //

DELIMITER ;

-- =====================================================
-- CREATE TRIGGERS
-- =====================================================

DELIMITER //

-- Trigger: Update health score after health log insert
CREATE TRIGGER tr_update_health_score_after_insert
AFTER INSERT ON health_tracker
FOR EACH ROW
BEGIN
    DECLARE v_score INT;
    CALL sp_calculate_health_score(NEW.pet_id);
END //

-- Trigger: Create reminder for upcoming vaccination
CREATE TRIGGER tr_create_vaccination_reminder
AFTER INSERT ON vaccinations
FOR EACH ROW
BEGIN
    IF NEW.next_due_date IS NOT NULL THEN
        INSERT INTO reminders (user_id, pet_id, reminder_type, title, reminder_date, priority)
        SELECT user_id, NEW.pet_id, 'vaccination', 
               CONCAT(pet_name, ' - Vaccination Due: ', NEW.vaccine_name),
               DATE_SUB(NEW.next_due_date, INTERVAL 7 DAY),
               'high'
        FROM pets WHERE pet_id = NEW.pet_id;
    END IF;
END //

DELIMITER ;

-- =====================================================
-- GRANT PERMISSIONS (Adjust as needed)
-- =====================================================
-- CREATE USER 'vetcare_user'@'localhost' IDENTIFIED BY 'secure_password_here';
-- GRANT SELECT, INSERT, UPDATE, DELETE ON vetcare_db.* TO 'vetcare_user'@'localhost';
-- FLUSH PRIVILEGES;

-- =====================================================
-- END OF SCHEMA
-- =====================================================
