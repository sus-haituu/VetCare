<?php
/**
 * Get User's Pets API
 * GET /api/pets/get_pets.php?user_id=1
 */

require_once '../../config/config.php';
require_once '../../config/database.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    errorResponse('Method not allowed', 405);
}

$userId = isset($_GET['user_id']) ? intval($_GET['user_id']) : null;

if (!$userId) {
    errorResponse('User ID is required', 400);
}

try {
    $database = new Database();
    $db = $database->getConnection();
    
    if (!$db) {
        errorResponse('Database connection failed', 500);
    }
    
    $query = "SELECT 
                pet_id,
                pet_name,
                species,
                breed,
                date_of_birth,
                age,
                sex,
                neutered,
                weight,
                activity_level,
                allergies,
                medical_conditions,
                microchip_number,
                pet_image,
                created_at
              FROM pets 
              WHERE user_id = :user_id AND is_active = 1
              ORDER BY created_at DESC";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':user_id', $userId);
    $stmt->execute();
    
    $pets = $stmt->fetchAll();
    
    // Parse JSON fields
    foreach ($pets as &$pet) {
        $pet['allergies'] = !empty($pet['allergies']) ? json_decode($pet['allergies'], true) : [];
        $pet['medical_conditions'] = !empty($pet['medical_conditions']) ? json_decode($pet['medical_conditions'], true) : [];
    }
    
    successResponse($pets, 'Pets retrieved successfully');
    
} catch (PDOException $e) {
    logError('Get pets error: ' . $e->getMessage());
    errorResponse('An error occurred while fetching pets', 500);
}
?>
