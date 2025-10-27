<?php
/**
 * AI Diet Plan Generator API
 * POST /api/ai/diet_plan.php
 * 
 * Generates personalized diet plans using AI
 */

require_once '../../config/config.php';
require_once '../../config/database.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    errorResponse('Method not allowed', 405);
}

$data = json_decode(file_get_contents("php://input"), true);

$errors = validateRequired($data, ['pet_id']);
if (!empty($errors)) {
    errorResponse('Validation failed', 400, $errors);
}

$petId = intval($data['pet_id']);
$season = isset($data['season']) ? sanitizeInput($data['season']) : getCurrentSeason();
$location = isset($data['location']) ? sanitizeInput($data['location']) : 'India';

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
    
    // Get recent health logs for weight trend
    $logsQuery = "SELECT weight, log_date FROM health_tracker 
                  WHERE pet_id = :pet_id 
                  ORDER BY log_date DESC LIMIT 7";
    $logsStmt = $db->prepare($logsQuery);
    $logsStmt->bindParam(':pet_id', $petId);
    $logsStmt->execute();
    $recentLogs = $logsStmt->fetchAll();
    
    // Build diet plan prompt
    $prompt = buildDietPlanPrompt($pet, $season, $location, $recentLogs);
    
    // Call OpenAI
    $messages = [
        ['role' => 'user', 'content' => $prompt]
    ];
    
    $aiResponse = callOpenAIForDiet($messages);
    
    if (!$aiResponse['success']) {
        $dietPlan = getFallbackDietPlan($pet);
    } else {
        $dietPlan = parseDietPlanResponse($aiResponse['message'], $petId, $season);
    }
    
    // Save diet plan to database
    $dietId = saveDietPlan($db, $petId, $season, $dietPlan);
    $dietPlan['diet_id'] = $dietId;
    
    successResponse($dietPlan, 'Diet plan generated successfully');
    
} catch (Exception $e) {
    logError('Diet plan error: ' . $e->getMessage());
    errorResponse('An error occurred while generating diet plan', 500);
}

function buildDietPlanPrompt($pet, $season, $location, $recentLogs) {
    $age = $pet['age'] ?? 'unknown';
    $allergies = !empty($pet['allergies']) ? json_decode($pet['allergies'], true) : [];
    $conditions = !empty($pet['medical_conditions']) ? json_decode($pet['medical_conditions'], true) : [];
    
    $allergiesStr = !empty($allergies) ? implode(', ', $allergies) : 'none';
    $conditionsStr = !empty($conditions) ? implode(', ', $conditions) : 'none';
    
    $weightTrend = analyzeWeightTrend($recentLogs, $pet['weight']);
    
    return "You are an experienced veterinary nutritionist. Create a 7-day diet plan for the pet below. Use simple household ingredients and safe commercial brands if needed. Respect allergies and medical conditions. For each day provide 2-3 meals with portion sizes (grams), daily calories, and short notes. Also include season-specific recommendations for {$season}. Provide a short care note and a shopping list.

Pet profile:
- Species: {$pet['species']}
- Breed: {$pet['breed']}
- Age: {$age} years
- Weight: {$pet['weight']} kg
- Activity: {$pet['activity_level']}
- Allergies: {$allergiesStr}
- Medical conditions: {$conditionsStr}
- Neutered: " . ($pet['neutered'] ? 'yes' : 'no') . "

Location: {$location} (season: {$season})
{$weightTrend}

Constraints: 
- Avoid all listed allergens
- Consider medical conditions
- Provide practical, affordable options
- Include portion sizes in grams
- Do NOT recommend prescription supplements

Format your response as JSON with this structure:
{
  \"meals\": [
    {\"day\": 1, \"time\": \"08:00\", \"item\": \"...\", \"portionGrams\": 250, \"notes\": \"...\"},
    ...
  ],
  \"caloriesPerDay\": 1100,
  \"recommendations\": [\"...\", \"...\"],
  \"careNotes\": \"...\",
  \"shoppingList\": [\"...\", \"...\"]
}";
}

function analyzeWeightTrend($logs, $currentWeight) {
    if (count($logs) < 2) {
        return '';
    }
    
    $firstWeight = end($logs)['weight'];
    $lastWeight = $logs[0]['weight'];
    $change = $lastWeight - $firstWeight;
    
    if (abs($change) < 0.3) {
        return 'Recent weight trend: stable';
    }
    
    $trend = $change > 0 ? "gaining ({$change}kg)" : "losing (" . abs($change) . "kg)";
    return "Recent weight trend: {$trend}";
}

function getCurrentSeason() {
    $month = date('n');
    if ($month >= 3 && $month <= 5) return 'spring';
    if ($month >= 6 && $month <= 8) return 'summer';
    if ($month >= 9 && $month <= 11) return 'autumn';
    return 'winter';
}

function callOpenAIForDiet($messages) {
    $apiKey = OPENAI_API_KEY;
    
    if (empty($apiKey)) {
        return ['success' => false, 'error' => 'No API key'];
    }
    
    $url = 'https://api.openai.com/v1/chat/completions';
    
    $data = [
        'model' => OPENAI_MODEL,
        'messages' => $messages,
        'temperature' => 0.7,
        'max_tokens' => 2000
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

function parseDietPlanResponse($response, $petId, $season) {
    preg_match('/\{[\s\S]*\}/', $response, $matches);
    
    if (!empty($matches)) {
        $parsed = json_decode($matches[0], true);
        if ($parsed) {
            return [
                'pet_id' => $petId,
                'season' => $season,
                'meals' => $parsed['meals'] ?? [],
                'caloriesPerDay' => $parsed['caloriesPerDay'] ?? 1000,
                'recommendations' => $parsed['recommendations'] ?? [],
                'careNotes' => $parsed['careNotes'] ?? '',
                'shoppingList' => $parsed['shoppingList'] ?? [],
                'vetApprovalRequired' => false,
                'status' => 'active'
            ];
        }
    }
    
    return getFallbackDietPlan(['pet_id' => $petId]);
}

function getFallbackDietPlan($pet) {
    return [
        'pet_id' => $pet['pet_id'],
        'season' => getCurrentSeason(),
        'meals' => [
            ['day' => 1, 'time' => '08:00', 'item' => 'High-quality kibble', 'portionGrams' => 200, 'notes' => 'Morning meal'],
            ['day' => 1, 'time' => '18:00', 'item' => 'High-quality kibble', 'portionGrams' => 200, 'notes' => 'Evening meal']
        ],
        'caloriesPerDay' => 1000,
        'recommendations' => ['Consult with a veterinarian for a personalized diet plan', 'Ensure fresh water is always available'],
        'careNotes' => 'This is a basic plan. Please consult your veterinarian for specific dietary needs.',
        'shoppingList' => ['High-quality dog/cat food', 'Fresh water'],
        'vetApprovalRequired' => true,
        'status' => 'pending_approval'
    ];
}

function saveDietPlan($db, $petId, $season, $dietPlan) {
    $query = "INSERT INTO diet_plans 
              (pet_id, season, start_date, daily_calories, meals, recommendations, 
               care_notes, shopping_list, created_by, vet_approved, status) 
              VALUES 
              (:pet_id, :season, CURDATE(), :calories, :meals, :recommendations, 
               :care_notes, :shopping_list, 'ai', 0, :status)";
    
    $stmt = $db->prepare($query);
    $stmt->bindParam(':pet_id', $petId);
    $stmt->bindParam(':season', $season);
    $stmt->bindParam(':calories', $dietPlan['caloriesPerDay']);
    
    $mealsJson = json_encode($dietPlan['meals']);
    $stmt->bindParam(':meals', $mealsJson);
    
    $recommendationsJson = json_encode($dietPlan['recommendations']);
    $stmt->bindParam(':recommendations', $recommendationsJson);
    
    $stmt->bindParam(':care_notes', $dietPlan['careNotes']);
    
    $shoppingListJson = json_encode($dietPlan['shoppingList']);
    $stmt->bindParam(':shopping_list', $shoppingListJson);
    
    $status = $dietPlan['status'] ?? 'active';
    $stmt->bindParam(':status', $status);
    
    $stmt->execute();
    
    return $db->lastInsertId();
}
?>
