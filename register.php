<?php
/**
 * User Registration API
 * POST /api/auth/register.php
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
$errors = validateRequired($data, ['name', 'email', 'password']);
if (!empty($errors)) {
    errorResponse('Validation failed', 400, $errors);
}

$name = sanitizeInput($data['name']);
$email = sanitizeInput($data['email']);
$password = $data['password'];
$phone = isset($data['phone']) ? sanitizeInput($data['phone']) : null;
$role = isset($data['role']) && in_array($data['role'], ['user', 'doctor']) ? $data['role'] : 'user';

// Validate email format
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    errorResponse('Invalid email format', 400);
}

// Validate password strength
if (strlen($password) < 6) {
    errorResponse('Password must be at least 6 characters long', 400);
}

try {
    // Database connection
    $database = new Database();
    $db = $database->getConnection();
    
    if (!$db) {
        errorResponse('Database connection failed', 500);
    }
    
    // Check if email already exists
    $checkQuery = "SELECT id FROM users WHERE email = :email LIMIT 1";
    $checkStmt = $db->prepare($checkQuery);
    $checkStmt->bindParam(':email', $email);
    $checkStmt->execute();
    
    if ($checkStmt->fetch()) {
        errorResponse('Email already registered', 409);
    }
    
    // Hash password
    $hashedPassword = password_hash($password, PASSWORD_BCRYPT);
    
    // Insert new user
    $query = "INSERT INTO users (name, email, password, phone, role) 
              VALUES (:name, :email, :password, :phone, :role)";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':name', $name);
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':password', $hashedPassword);
    $stmt->bindParam(':phone', $phone);
    $stmt->bindParam(':role', $role);
    
    if ($stmt->execute()) {
        $userId = $db->lastInsertId();
        
        // Generate JWT token
        $token = base64_encode(json_encode([
            'user_id' => $userId,
            'email' => $email,
            'role' => $role,
            'exp' => time() + JWT_EXPIRATION
        ]));
        
        // Success response
        successResponse([
            'token' => $token,
            'user' => [
                'id' => $userId,
                'name' => $name,
                'email' => $email,
                'role' => $role,
                'phone' => $phone
            ]
        ], 'Registration successful', 201);
    } else {
        errorResponse('Registration failed', 500);
    }
    
} catch (PDOException $e) {
    logError('Registration error: ' . $e->getMessage());
    errorResponse('An error occurred during registration', 500);
}
?>
