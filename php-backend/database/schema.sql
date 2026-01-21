-- ============================================
-- FUSION MEDIA DATABASE SCHEMA
-- phpMyAdmin mein ye SQL run karo
-- Ye database aur tables create karega
-- ============================================

-- ============================================
-- DATABASE CREATE KARO
-- ============================================
CREATE DATABASE IF NOT EXISTS fusion_media
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE fusion_media;

-- ============================================
-- CONTACTS TABLE - Contact form submissions
-- ============================================
CREATE TABLE IF NOT EXISTS contacts (
    id INT AUTO_INCREMENT PRIMARY KEY COMMENT 'Unique ID',
    name VARCHAR(100) NOT NULL COMMENT 'Sender ka naam',
    email VARCHAR(255) NOT NULL COMMENT 'Sender ki email',
    phone VARCHAR(20) DEFAULT NULL COMMENT 'Phone number (optional)',
    subject VARCHAR(200) DEFAULT NULL COMMENT 'Message subject (optional)',
    message TEXT NOT NULL COMMENT 'Message content',
    status ENUM('new', 'read', 'replied', 'archived') DEFAULT 'new' COMMENT 'Contact status',
    ip_address VARCHAR(45) DEFAULT NULL COMMENT 'Sender IP address',
    user_agent TEXT DEFAULT NULL COMMENT 'Browser info',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT 'Jab submit hua',
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'Last update time',
    
    -- Indexes for faster queries
    INDEX idx_email (email),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- ADMIN USERS TABLE - Admin login ke liye
-- ============================================
CREATE TABLE IF NOT EXISTS admin_users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE COMMENT 'Login username',
    email VARCHAR(255) NOT NULL UNIQUE COMMENT 'Admin email',
    password_hash VARCHAR(255) NOT NULL COMMENT 'Hashed password',
    full_name VARCHAR(100) DEFAULT NULL COMMENT 'Admin ka naam',
    is_active TINYINT(1) DEFAULT 1 COMMENT 'Active ya nahi',
    last_login DATETIME DEFAULT NULL COMMENT 'Last login time',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_username (username),
    INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- SAMPLE ADMIN USER
-- Default Password: admin123 (production mein change karo!)
-- ============================================
INSERT INTO admin_users (username, email, password_hash, full_name) 
VALUES (
    'admin',
    'admin@fusionmedia.com',
    '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi',
    'Admin User'
) ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP;

-- ============================================
-- NEWSLETTER TABLE (Optional)
-- ============================================
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE COMMENT 'Subscriber email',
    is_active TINYINT(1) DEFAULT 1 COMMENT 'Subscribed ya unsubscribed',
    subscribed_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    unsubscribed_at DATETIME DEFAULT NULL,
    
    INDEX idx_email (email),
    INDEX idx_active (is_active)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- TEST DATA (Optional - delete in production)
-- ============================================
INSERT INTO contacts (name, email, phone, subject, message, status) VALUES
('Ali Khan', 'ali@example.com', '+923001234567', 'Website Inquiry', 'Mujhe apni company ki website banwani he.', 'new'),
('Sara Ahmed', 'sara@example.com', NULL, 'Mobile App', 'Kya aap mobile app bana sakte ho?', 'new'),
('Hassan Raza', 'hassan@example.com', '+923009876543', 'General', 'Apki services ke baare mein janna chahta hoon.', 'read');
