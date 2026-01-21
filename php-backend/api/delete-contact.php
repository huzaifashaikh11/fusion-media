<?php
// ============================================
// DELETE CONTACT API - Contact delete karo
// Endpoint: DELETE /api/delete-contact.php?id=123
// ============================================

// Config file include karo
require_once __DIR__ . '/../config/database.php';

// CORS headers set karo
setCorsHeaders();

// ============================================
// SIRF DELETE REQUEST ALLOW HE
// ============================================
if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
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
// DATABASE DELETE KARO
// ============================================
try {
    // Check if contact exists
    $checkSql = "SELECT id FROM contacts WHERE id = :id";
    $checkStmt = $pdo->prepare($checkSql);
    $checkStmt->execute([':id' => $contactId]);
    
    if (!$checkStmt->fetch()) {
        jsonResponse(['error' => 'Contact not found'], 404);
    }
    
    // Delete contact
    $sql = "DELETE FROM contacts WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([':id' => $contactId]);
    
    // ============================================
    // SUCCESS RESPONSE
    // ============================================
    jsonResponse([
        'success' => true,
        'message' => 'Contact deleted successfully',
        'id' => $contactId,
    ], 200);
    
} catch (PDOException $e) {
    error_log("Database error: " . $e->getMessage());
    jsonResponse(['error' => 'Failed to delete contact'], 500);
}