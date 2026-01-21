<?php
// ============================================
// CONTACT API - Contact form submissions handle karta he
// Endpoint: POST /api/contact.php
// ============================================

// ============================================
// DATABASE SETTINGS - Apni phpMyAdmin details yahan dalo
// ============================================
$db_host = 'localhost';           // Database server
$db_name = 'fusion_media';        // Database ka naam
$db_user = 'root';                // phpMyAdmin username
$db_pass = '';                    // phpMyAdmin password

// CORS - Frontend domain yahan dalo
$allowed_origin = '*';            // Ya specific: 'https://yoursite.com'

// ============================================
// HEADERS SET KARO
// ============================================
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: ' . $allowed_origin);
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// ============================================
// CORS PREFLIGHT - OPTIONS request handle karo
// ============================================
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// ============================================
// SIRF POST REQUEST ALLOW HE
// ============================================
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

// ============================================
// JSON INPUT PARSE KARO
// ============================================
$input = file_get_contents('php://input');
$data = json_decode($input, true);

if (json_last_error() !== JSON_ERROR_NONE) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid JSON data']);
    exit();
}

// ============================================
// REQUIRED FIELDS CHECK
// ============================================
$name = isset($data['name']) ? trim($data['name']) : '';
$email = isset($data['email']) ? trim($data['email']) : '';
$phone = isset($data['phone']) ? trim($data['phone']) : '';
$subject = isset($data['subject']) ? trim($data['subject']) : '';
$message = isset($data['message']) ? trim($data['message']) : '';

// ============================================
// VALIDATION - Sab fields validate karo
// ============================================

// Name check - zaruri he
if (empty($name)) {
    http_response_code(400);
    echo json_encode(['error' => 'Name is required']);
    exit();
}
if (strlen($name) > 100) {
    http_response_code(400);
    echo json_encode(['error' => 'Name must be less than 100 characters']);
    exit();
}

// Email check - zaruri he aur valid format
if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Valid email is required']);
    exit();
}
if (strlen($email) > 255) {
    http_response_code(400);
    echo json_encode(['error' => 'Email must be less than 255 characters']);
    exit();
}

// Message check - zaruri he
if (empty($message)) {
    http_response_code(400);
    echo json_encode(['error' => 'Message is required']);
    exit();
}
if (strlen($message) > 5000) {
    http_response_code(400);
    echo json_encode(['error' => 'Message must be less than 5000 characters']);
    exit();
}

// Phone check (optional)
if (!empty($phone) && strlen($phone) > 20) {
    http_response_code(400);
    echo json_encode(['error' => 'Phone must be less than 20 characters']);
    exit();
}

// Subject check (optional)
if (!empty($subject) && strlen($subject) > 200) {
    http_response_code(400);
    echo json_encode(['error' => 'Subject must be less than 200 characters']);
    exit();
}

// ============================================
// DATA SANITIZE KARO - XSS se bachao
// ============================================
$sanitizedData = [
    'name' => htmlspecialchars($name, ENT_QUOTES, 'UTF-8'),
    'email' => strtolower($email),
    'phone' => !empty($phone) ? htmlspecialchars($phone, ENT_QUOTES, 'UTF-8') : null,
    'subject' => !empty($subject) ? htmlspecialchars($subject, ENT_QUOTES, 'UTF-8') : null,
    'message' => htmlspecialchars($message, ENT_QUOTES, 'UTF-8'),
    'status' => 'new',
    'ip_address' => $_SERVER['REMOTE_ADDR'] ?? null,
    'user_agent' => $_SERVER['HTTP_USER_AGENT'] ?? null,
];

// ============================================
// DATABASE CONNECTION
// ============================================
try {
    $pdo = new PDO(
        "mysql:host=$db_host;dbname=$db_name;charset=utf8mb4",
        $db_user,
        $db_pass,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );

    // ============================================
    // DATABASE MEIN SAVE KARO
    // ============================================
    $sql = "INSERT INTO contacts (name, email, phone, subject, message, status, ip_address, user_agent, created_at, updated_at) 
            VALUES (:name, :email, :phone, :subject, :message, :status, :ip_address, :user_agent, NOW(), NOW())";
    
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':name' => $sanitizedData['name'],
        ':email' => $sanitizedData['email'],
        ':phone' => $sanitizedData['phone'],
        ':subject' => $sanitizedData['subject'],
        ':message' => $sanitizedData['message'],
        ':status' => $sanitizedData['status'],
        ':ip_address' => $sanitizedData['ip_address'],
        ':user_agent' => $sanitizedData['user_agent'],
    ]);

    $contactId = $pdo->lastInsertId();

    // ============================================
    // OPTIONAL: EMAIL NOTIFICATION
    // Uncomment aur configure karo agar email chahiye
    // ============================================
    /*
    $to = 'admin@fusionmedia.com';
    $email_subject = 'New Contact: ' . ($sanitizedData['subject'] ?: 'No Subject');
    $email_body = "
        Naya contact form submission:
        
        Naam: {$sanitizedData['name']}
        Email: {$sanitizedData['email']}
        Phone: {$sanitizedData['phone']}
        Subject: {$sanitizedData['subject']}
        
        Message:
        {$sanitizedData['message']}
        
        ---
        IP: {$sanitizedData['ip_address']}
        Time: " . date('Y-m-d H:i:s') . "
    ";
    
    $headers = "From: noreply@fusionmedia.com\r\n";
    $headers .= "Reply-To: {$sanitizedData['email']}\r\n";
    
    mail($to, $email_subject, $email_body, $headers);
    */

    // ============================================
    // SUCCESS RESPONSE
    // ============================================
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Contact form submitted successfully',
        'id' => $contactId,
    ]);

} catch (PDOException $e) {
    // Database error
    error_log("Database error: " . $e->getMessage());
    http_response_code(500);
    echo json_encode(['error' => 'Failed to save contact. Please try again.']);
}
?>