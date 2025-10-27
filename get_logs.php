<?php
/**
 * Get Health Logs API
 * GET /api/health/get_logs.php?pet_id=1&limit=30
 */

require_once '../../config/config.php';
require_once '../../config/database.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    errorResponse('Method not allowed', 405);
}

$petId = isset($_GET['pet_id']) ? intval($_GET['pet_id']) : null;
$limit = isset($_GET['limit']) ? intval($_GET['limit']) : 30;

if (!$petId) {
    errorResponse('Pet ID is required', 400);
}

if ($limit > 100) {
    $limit = 100;
}

try {
    $database = new Database();
    $db = $database->getConnection();
    
    if (!$db) {
        errorResponse('Database connection failed', 500);
    }
    
    $query = "SELECT 
                tracker_id,
                log_date,
                log_time,
                weight,
                appetite,
                stool,
                urination,
                behavior,
                symptoms,
                notes,
                health_score,
                temperature,
                heart_rate,
                respiratory_rate,
                urgency_level,
                ai_analysis,
                created_at
              FROM health_tracker 
              WHERE pet_id = :pet_id
              ORDER BY log_date DESC, log_time DESC
              LIMIT :limit";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':pet_id', $petId, PDO::PARAM_INT);
    $stmt->bindParam(':limit', $limit, PDO::PARAM_INT);
    $stmt->execute();
    
    $logs = $stmt->fetchAll();
    
    // Parse JSON fields
    foreach ($logs as &$log) {
        $log['symptoms'] = !empty($log['symptoms']) ? json_decode($log['symptoms'], true) : [];
        $log['ai_analysis'] = !empty($log['ai_analysis']) ? json_decode($log['ai_analysis'], true) : null;
    }
    
    // Calculate health score
    $healthScore = calculateHealthScore($logs);
    
    successResponse([
        'logs' => $logs,
        'health_score' => $healthScore,
        'total_logs' => count($logs)
    ], 'Health logs retrieved successfully');
    
} catch (PDOException $e) {
    logError('Get health logs error: ' . $e->getMessage());
    errorResponse('An error occurred while fetching health logs', 500);
}

function calculateHealthScore($logs) {
    if (empty($logs)) {
        return 85;
    }
    
    $recentLogs = array_slice($logs, 0, 7);
    $score = 100;
    
    foreach ($recentLogs as $log) {
        if ($log['appetite'] === 'reduced') $score -= 5;
        if ($log['appetite'] === 'none') $score -= 10;
        if ($log['stool'] === 'diarrhea') $score -= 8;
        if ($log['stool'] === 'constipation') $score -= 5;
        if ($log['stool'] === 'bloody') $score -= 15;
        if ($log['behavior'] === 'lethargic') $score -= 7;
        if ($log['behavior'] === 'aggressive') $score -= 6;
        
        $symptoms = !empty($log['symptoms']) ? json_decode($log['symptoms'], true) : [];
        $score -= count($symptoms) * 5;
        
        if ($log['urgency_level'] === 'URGENT') $score -= 20;
        if ($log['urgency_level'] === 'MONITOR') $score -= 10;
    }
    
    return max(0, min(100, $score));
}
?>
