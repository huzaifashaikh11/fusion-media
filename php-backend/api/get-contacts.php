<?php
// ============================================
// GET CONTACTS API - Sab contacts dekho (Admin ke liye)
// Endpoint: GET /api/get-contacts.php
// ============================================

// Config file include karo
require_once __DIR__ . '/../config/database.php';

// CORS headers set karo
setCorsHeaders();

// ============================================
// SIRF GET REQUEST ALLOW HE
// ============================================
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    jsonResponse(['error' => 'Method not allowed'], 405);
}

// ============================================
// OPTIONAL: SIMPLE AUTH CHECK
// Production mein proper authentication use karo
// ============================================
$authHeader = isset($_SERVER['HTTP_AUTHORIZATION']) ? $_SERVER['HTTP_AUTHORIZATION'] : '';
$adminToken = 'your-secret-admin-token'; // Ye apna token set karo

// Uncomment ye lines agar auth chahiye:
// if ($authHeader !== 'Bearer ' . $adminToken) {
//     jsonResponse(['error' => 'Unauthorized'], 401);
// }

// ============================================
// PAGINATION PARAMETERS
// ============================================
$page = isset($_GET['page']) ? max(1, (int)$_GET['page']) : 1;
$limit = isset($_GET['limit']) ? min(100, max(1, (int)$_GET['limit'])) : 20;
$offset = ($page - 1) * $limit;

// Status filter (optional)
$status = isset($_GET['status']) ? $_GET['status'] : null;

// ============================================
// CONTACTS FETCH KARO
// ============================================
try {
    // Total count
    $countSql = "SELECT COUNT(*) as total FROM contacts";
    $countParams = [];
    
    if ($status) {
        $countSql .= " WHERE status = :status";
        $countParams[':status'] = $status;
    }
    
    $countStmt = $pdo->prepare($countSql);
    $countStmt->execute($countParams);
    $total = $countStmt->fetch()['total'];
    
    // Contacts fetch
    $sql = "SELECT id, name, email, phone, subject, message, status, created_at, updated_at 
            FROM contacts";
    $params = [];
    
    if ($status) {
        $sql .= " WHERE status = :status";
        $params[':status'] = $status;
    }
    
    $sql .= " ORDER BY created_at DESC LIMIT :limit OFFSET :offset";
    
    $stmt = $pdo->prepare($sql);
    $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
    $stmt->bindValue(':offset', $offset, PDO::PARAM_INT);
    
    if ($status) {
        $stmt->bindValue(':status', $status, PDO::PARAM_STR);
    }
    
    $stmt->execute();
    $contacts = $stmt->fetchAll();
    
    // ============================================
    // SUCCESS RESPONSE
    // ============================================
    jsonResponse([
        'success' => true,
        'data' => $contacts,
        'pagination' => [
            'page' => $page,
            'limit' => $limit,
            'total' => (int)$total,
            'total_pages' => ceil($total / $limit),
        ],
    ], 200);
    
} catch (PDOException $e) {
    error_log("Database error: " . $e->getMessage());
    jsonResponse(['error' => 'Failed to fetch contacts'], 500);
}