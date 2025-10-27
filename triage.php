<?php
/**
 * AI Symptom Triage API
 * POST /api/ai/triage.php
 * 
 * Analyzes pet symptoms and provides urgency assessment
 */

require_once '../../config/config.php';
require_once '../../config/database.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    errorResponse('Method not allowed', 405);
}

$data = json_decode(file_get_contents("php://input"), true);

// Validate required fields
$errors = validateRequired($data, ['pet_id', 'appetite', 'stool', 'behavior']);
if (!empty($errors)) {
    errorResponse('Validation failed', 400, $errors);
}

$petId = intval($data['pet_id']);
$healthLog = [
    'appetite' => sanitizeInput($data['appetite']),
    'stool' => sanitizeInput($data['stool']),
    'urination' => isset($data['urination']) ? sanitizeInput($data['urination']) : 'normal',
    'behavior' => sanitizeInput($data['behavior']),
    'symptoms' => isset($data['symptoms']) ? $data['symptoms'] : [],
    'weight' => isset($data['weight']) ? floatval($data['weight']) : null,
    'notes' => isset($data['notes']) ? sanitizeInput($data['notes']) : ''
];

try {
    $database = new Database();
    $db = $database->getConnection();
    
    if (!$db) {
        errorResponse('Database connection failed', 500);
    }
    
    // Get pet profile
    $petQuery = "SELECT * FROM pets WHERE pet_id = :pet_id";
    $petStmt = $db->prepare($petQuery);
    $petStmt->bindParam(':pet_id', $petId);
    $petStmt->execute();
    $pet = $petStmt->fetch();
    
    if (!$pet) {
        errorResponse('Pet not found', 404);
    }
    
    // Build triage prompt
    $prompt = buildTriagePrompt($pet, $healthLog);
    
    // Call OpenAI
    $messages = [
        ['role' => 'user', 'content' => $prompt]
    ];
    
    $aiResponse = callOpenAIForTriage($messages);
    
    if (!$aiResponse['success']) {
        // Fallback triage
        $triageResult = getFallbackTriage($healthLog);
    } else {
        $triageResult = parseTriageResponse($aiResponse['message']);
    }
    
    // Save health log
    $trackerId = saveHealthLog($db, $petId, $healthLog, $triageResult);
    
    // Save triage result
    saveTriageResult($db, $petId, $trackerId, $triageResult);
    
    successResponse($triageResult, 'Triage completed successfully');
    
} catch (Exception $e) {
    logError('Triage error: ' . $e->getMessage());
    errorResponse('An error occurred during triage', 500);
}

function buildTriagePrompt($pet, $healthLog) {
    $age = $pet['age'] ?? 'unknown';
    $conditions = !empty($pet['medical_conditions']) ? json_decode($pet['medical_conditions'], true) : [];
    $conditionsStr = !empty($conditions) ? implode(', ', $conditions) : 'none';
    $symptomsStr = !empty($healthLog['symptoms']) ? implode(', ', $healthLog['symptoms']) : 'none';
    
    return "You are a veterinary triage assistant. Use the following pet data and health log. Classify urgency: LOW, MONITOR, or URGENT. Provide up to 3 immediate actions and whether a vet visit is recommended within 24 hours. Always include reasoning and confidence level (0-100%). Do NOT give medical diagnosis—only suggest actions and escalate if danger signs.

Pet profile:
- Species: {$pet['species']}
- Breed: {$pet['breed']}
- Age: {$age} years
- Weight: {$pet['weight']} kg
- Medical conditions: {$conditionsStr}

Health log:
- Timestamp: " . date('Y-m-d H:i:s') . "
- Appetite: {$healthLog['appetite']}
- Stool: {$healthLog['stool']}
- Urination: {$healthLog['urination']}
- Behavior: {$healthLog['behavior']}
- Symptoms: {$symptomsStr}
- Weight: " . ($healthLog['weight'] ?? $pet['weight']) . " kg
- Notes: {$healthLog['notes']}

Format your response as JSON:
{
  \"urgency\": \"LOW|MONITOR|URGENT\",
  \"actions\": [\"action 1\", \"action 2\", \"action 3\"],
  \"vetVisitRecommended\": true/false,
  \"timeframe\": \"within 24 hours|within 3 days|monitor for now\",
  \"reasoning\": \"...\",
  \"confidence\": 85,
  \"redFlags\": [\"flag1\", \"flag2\"] or []
}";
}

function callOpenAIForTriage($messages) {
    $apiKey = OPENAI_API_KEY;
    
    if (empty($apiKey)) {
        return ['success' => false, 'error' => 'No API key'];
    }
    
    $url = 'https://api.openai.com/v1/chat/completions';
    
    $data = [
        'model' => OPENAI_MODEL,
        'messages' => $messages,
        'temperature' => 0.3,
        'max_tokens' => 1000
    ];
    
    $ch = curl_init($url);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_POST, true);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
    curl_setopt($ch, CURLOPT_HTTPHEADER, [
        'Content-Type: application/json',
        'Authorization: Bearer ' . $apiKey
    ]);
    
    $response = curl_exec($ch);
    $httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    
    if ($httpCode !== 200) {
        return ['success' => false, 'error' => 'API error'];
    }
    
    $result = json_decode($response, true);
    
    if (!isset($result['choices'][0]['message']['content'])) {
        return ['success' => false, 'error' => 'Invalid response'];
    }
    
    return [
        'success' => true,
        'message' => $result['choices'][0]['message']['content']
    ];
}

function parseTriageResponse($response) {
    // Try to extract JSON
    preg_match('/\{[\s\S]*\}/', $response, $matches);
    
    if (!empty($matches)) {
        $parsed = json_decode($matches[0], true);
        if ($parsed) {
            return $parsed;
        }
    }
    
    return getFallbackTriage([]);
}

function getFallbackTriage($healthLog) {
    $urgency = 'MONITOR';
    $confidence = 50;
    
    // Check for emergency symptoms
    if (!empty($healthLog['symptoms'])) {
        $emergencySymptoms = ['difficulty breathing', 'collapse', 'seizures', 'severe bleeding'];
        foreach ($healthLog['symptoms'] as $symptom) {
            if (in_array(strtolower($symptom), $emergencySymptoms)) {
                $urgency = 'URGENT';
                $confidence = 95;
                break;
            }
        }
    }
    
    return [
        'urgency' => $urgency,
        'actions' => [
            'Monitor symptoms for 24 hours',
            'Ensure adequate water intake',
            'Contact vet if symptoms worsen'
        ],
        'vetVisitRecommended' => true,
        'timeframe' => 'within 3 days',
        'reasoning' => 'Unable to perform full assessment. Recommend veterinary consultation for safety.',
        'confidence' => $confidence,
        'redFlags' => []
    ];
}

function saveHealthLog($db, $petId, $healthLog, $triageResult) {
    $query = "INSERT INTO health_tracker 
              (pet_id, log_date, log_time, weight, appetite, stool, urination, behavior, 
               symptoms, notes, urgency_level, ai_analysis) 
              VALUES 
              (:pet_id, CURDATE(), CURTIME(), :weight, :appetite, :stool, :urination, :behavior, 
               :symptoms, :notes, :urgency, :ai_analysis)";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':pet_id', $petId);
    $stmt->bindParam(':weight', $healthLog['weight']);
    $stmt->bindParam(':appetite', $healthLog['appetite']);
    $stmt->bindParam(':stool', $healthLog['stool']);
    $stmt->bindParam(':urination', $healthLog['urination']);
    $stmt->bindParam(':behavior', $healthLog['behavior']);
    
    $symptomsJson = json_encode($healthLog['symptoms']);
    $stmt->bindParam(':symptoms', $symptomsJson);
    $stmt->bindParam(':notes', $healthLog['notes']);
    $stmt->bindParam(':urgency', $triageResult['urgency']);
    
    $aiAnalysis = json_encode($triageResult);
    $stmt->bindParam(':ai_analysis', $aiAnalysis);
    
    $stmt->execute();
    
    return $db->lastInsertId();
}

function saveTriageResult($db, $petId, $trackerId, $triageResult) {
    $query = "INSERT INTO ai_triage_results 
              (pet_id, tracker_id, urgency_level, confidence_score, actions, 
               vet_visit_recommended, timeframe, reasoning, red_flags) 
              VALUES 
              (:pet_id, :tracker_id, :urgency, :confidence, :actions, 
               :vet_visit, :timeframe, :reasoning, :red_flags)";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':pet_id', $petId);
    $stmt->bindParam(':tracker_id', $trackerId);
    $stmt->bindParam(':urgency', $triageResult['urgency']);
    $stmt->bindParam(':confidence', $triageResult['confidence']);
    
    $actionsJson = json_encode($triageResult['actions']);
    $stmt->bindParam(':actions', $actionsJson);
    
    $vetVisit = $triageResult['vetVisitRecommended'] ? 1 : 0;
    $stmt->bindParam(':vet_visit', $vetVisit);
    $stmt->bindParam(':timeframe', $triageResult['timeframe']);
    $stmt->bindParam(':reasoning', $triageResult['reasoning']);
    
    $redFlagsJson = json_encode($triageResult['redFlags'] ?? []);
    $stmt->bindParam(':red_flags', $redFlagsJson);
    
    $stmt->execute();
}
?>
