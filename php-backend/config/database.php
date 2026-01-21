<?php
// ============================================
// DATABASE CONFIG FILE
// Is file mein database connection ki settings hain
// Apni phpMyAdmin ki details yahan dalo
// ============================================

// ============================================
// DATABASE SETTINGS - Ye apni settings se badlo
// ============================================
define('DB_HOST', 'localhost');           // Database server (usually localhost)
define('DB_NAME', 'fusion_media');        // Database ka naam
define('DB_USER', 'root');                // phpMyAdmin username
define('DB_PASS', '');                    // phpMyAdmin password

// ============================================
// CORS SETTINGS - Frontend URL yahan dalo
// ============================================
define('ALLOWED_ORIGIN', '*');            // Ya specific domain: 'https://yoursite.com'

// ============================================
// DATABASE CONNECTION - PDO se connect karo
// ============================================
try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );
} catch (PDOException $e) {
    // Error aaye to json response bhejo
    header('Content-Type: application/json');
    http_response_code(500);
    echo json_encode(['error' => 'Database connection failed']);
    exit;
}

// ============================================
// CORS HEADERS - Cross-origin requests allow karo
// ============================================
function setCorsHeaders() {
    header('Access-Control-Allow-Origin: ' . ALLOWED_ORIGIN);
    header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Authorization');
    header('Content-Type: application/json');
    
    // OPTIONS request handle karo (preflight)
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        http_response_code(200);
        exit;
    }
}

// ============================================
// HELPER FUNCTIONS
// ============================================

// Text sanitize karo - XSS se bachao
function sanitizeText($text) {
    return htmlspecialchars(trim($text), ENT_QUOTES, 'UTF-8');
}

// Email validate karo
function isValidEmail($email) {
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false;
}

// JSON response bhejo
function jsonResponse($data, $statusCode = 200) {
    http_response_code($statusCode);
    echo json_encode($data);
    exit;
}
