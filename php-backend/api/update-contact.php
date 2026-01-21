<?php
// ============================================
// UPDATE CONTACT API - Contact status update karo
// Endpoint: PUT /api/update-contact.php?id=123
// ============================================

// Config file include karo
require_once __DIR__ . '/../config/database.php';

// CORS headers set karo
setCorsHeaders();

// ============================================
// SIRF PUT REQUEST ALLOW HE
// ============================================
if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

// ============================================
// CONTACT ID CHECK
// ============================================
$contactId = isset($_GET['id']) ? (int)$_GET['id'] : 0;

if ($contactId <= 0) {
    jsonResponse(['error' => 'Valid contact ID is required'], 400);
}

// ============================================
// REQUEST BODY PARSE KARO
// ============================================
$rawInput = file_get_contents('php://input');
$data = json_decode($rawInput, true);

if (json_last_error() !== JSON_ERROR_NONE) {
    jsonResponse(['error' => 'Invalid JSON data'], 400);
}

// ============================================
// STATUS VALIDATE KARO
// ============================================
$allowedStatuses = ['new', 'read', 'replied', 'archived'];
$newStatus = isset($data['status']) ? trim($data['status']) : '';

if (empty($newStatus) || !in_array($newStatus, $allowedStatuses)) {
    jsonResponse(['error' => 'Valid status is required. Allowed: ' . implode(', ', $allowedStatuses)], 400);
}

// ============================================
// DATABASE UPDATE KARO
// ============================================
try {
    // Check if contact exists
    $checkSql = "SELECT id FROM contacts WHERE id = :id";
    $checkStmt = $pdo->prepare($checkSql);
    $checkStmt->execute([':id' => $contactId]);
    
    if (!$checkStmt->fetch()) {
        jsonResponse(['error' => 'Contact not found'], 404);
    }
    
    // Update status
    $sql = "UPDATE contacts SET status = :status, updated_at = NOW() WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':status' => $newStatus,
        ':id' => $contactId,
    ]);
    
    // ============================================
    // SUCCESS RESPONSE
    // ============================================
    jsonResponse([
        'success' => true,
        'message' => 'Contact status updated successfully',
        'id' => $contactId,
        'status' => $newStatus,
    ], 200);
    
} catch (PDOException $e) {
    error_log("Database error: " . $e->getMessage());
    jsonResponse(['error' => 'Failed to update contact'], 500);
}