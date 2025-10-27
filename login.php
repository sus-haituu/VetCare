<?php
/**
 * User Login API
 * POST /api/auth/login.php
 */

require_once '../../config/config.php';
require_once '../../config/database.php';

header('Content-Type: application/json');

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    errorResponse('Method not allowed', 405);
}

// Get posted data
$data = json_decode(file_get_contents("php://input"), true);

// Validate required fields
$errors = validateRequired($data, ['email', 'password']);
if (!empty($errors)) {
    errorResponse('Validation failed', 400, $errors);
}

$email = sanitizeInput($data['email']);
$password = $data['password'];

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    errorResponse('Invalid email format', 400);
}

try {
    // Database connection
    $database = new Database();
    $db = $database->getConnection();
    
    if (!$db) {
        errorResponse('Database connection failed', 500);
    }
    
    // Query user
    $query = "SELECT id, name, email, password, role, phone, profile_image, is_active, email_verified 
              FROM users 
              WHERE email = :email 
              LIMIT 1";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':email', $email);
    $stmt->execute();
    
    $user = $stmt->fetch();
    
    // Check if user exists
    if (!$user) {
        errorResponse('Invalid credentials', 401);
    }
    
    // Check if account is active
    if (!$user['is_active']) {
        errorResponse('Account is deactivated. Please contact support.', 403);
    }
    
    // Verify password
    if (!password_verify($password, $user['password'])) {
        errorResponse('Invalid credentials', 401);
    }
    
    // Update last login
    $updateQuery = "UPDATE users SET last_login = NOW() WHERE id = :id";
    $updateStmt = $db->prepare($updateQuery);
    $updateStmt->bindParam(':id', $user['id']);
    $updateStmt->execute();
    
    // Generate JWT token (simplified - use proper JWT library in production)
    $token = base64_encode(json_encode([
        'user_id' => $user['id'],
        'email' => $user['email'],
        'role' => $user['role'],
        'exp' => time() + JWT_EXPIRATION
    ]));
    
    // Remove password from response
    unset($user['password']);
    
    // Success response
    successResponse([
        'token' => $token,
        'user' => $user
    ], 'Login successful');
    
} catch (PDOException $e) {
    logError('Login error: ' . $e->getMessage());
    errorResponse('An error occurred during login', 500);
}
?>
