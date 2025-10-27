<?php
/**
 * AI Chatbot API
 * POST /api/ai/chatbot.php
 * 
 * Handles AI chat conversations with OpenAI integration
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
$errors = validateRequired($data, ['message', 'pet_id']);
if (!empty($errors)) {
    errorResponse('Validation failed', 400, $errors);
}

$message = sanitizeInput($data['message']);
$petId = intval($data['pet_id']);
$userId = isset($data['user_id']) ? intval($data['user_id']) : null;
$sessionId = isset($data['session_id']) ? sanitizeInput($data['session_id']) : uniqid('chat_');
$conversationHistory = isset($data['conversation_history']) ? $data['conversation_history'] : [];

try {
    // Database connection
    $database = new Database();
    $db = $database->getConnection();
    
    if (!$db) {
        errorResponse('Database connection failed', 500);
    }
    
    // Get pet profile for context
    $petQuery = "SELECT p.*, u.name as owner_name 
                 FROM pets p 
                 JOIN users u ON p.user_id = u.id 
                 WHERE p.pet_id = :pet_id";
    $petStmt = $db->prepare($petQuery);
    $petStmt->bindParam(':pet_id', $petId);
    $petStmt->execute();
    $pet = $petStmt->fetch();
    
    if (!$pet) {
        errorResponse('Pet not found', 404);
    }
    
    // Build system prompt with pet context
    $systemPrompt = buildChatSystemPrompt($pet);
    
    // Prepare messages for OpenAI
    $messages = [
        ['role' => 'system', 'content' => $systemPrompt]
    ];
    
    // Add conversation history
    foreach ($conversationHistory as $msg) {
        if (isset($msg['role']) && isset($msg['content'])) {
            $messages[] = [
                'role' => $msg['role'],
                'content' => $msg['content']
            ];
        }
    }
    
    // Add current user message
    $messages[] = [
        'role' => 'user',
        'content' => $message
    ];
    
    // Call OpenAI API
    $aiResponse = callOpenAI($messages);
    
    if (!$aiResponse['success']) {
        errorResponse($aiResponse['error'], 500);
    }
    
    $assistantMessage = $aiResponse['message'];
    $tokensUsed = $aiResponse['tokens_used'];
    
    // Save chat history to database
    if ($userId) {
        saveChatMessage($db, $userId, $petId, $sessionId, 'user', $message);
        saveChatMessage($db, $userId, $petId, $sessionId, 'assistant', $assistantMessage, $tokensUsed);
    }
    
    // Success response
    successResponse([
        'message' => $assistantMessage,
        'session_id' => $sessionId,
        'tokens_used' => $tokensUsed
    ], 'Chat response generated');
    
} catch (Exception $e) {
    logError('Chatbot error: ' . $e->getMessage());
    errorResponse('An error occurred while processing your request', 500);
}

/**
 * Build system prompt with pet context
 */
function buildChatSystemPrompt($pet) {
    $age = $pet['age'] ?? 'unknown';
    $allergies = !empty($pet['allergies']) ? json_decode($pet['allergies'], true) : [];
    $conditions = !empty($pet['medical_conditions']) ? json_decode($pet['medical_conditions'], true) : [];
    
    $allergiesStr = !empty($allergies) ? implode(', ', $allergies) : 'none';
    $conditionsStr = !empty($conditions) ? implode(', ', $conditions) : 'none';
    
    return "You are VCAI (VetCare AI Assistant), a helpful and empathetic veterinary assistant. You're chatting with the owner of {$pet['pet_name']}, a {$age}-year-old {$pet['breed']} {$pet['species']}.

Pet details:
- Weight: {$pet['weight']} kg
- Activity level: {$pet['activity_level']}
- Allergies: {$allergiesStr}
- Medical conditions: {$conditionsStr}

Your role:
- Provide helpful, evidence-based advice
- Be empathetic and supportive
- ALWAYS recommend seeing a vet for serious symptoms
- Never diagnose or prescribe medication
- Keep responses concise (2-3 paragraphs max)
- Use simple, friendly language

IMPORTANT SAFETY RULES:
- If symptoms include: difficulty breathing, severe bleeding, collapse, seizures, suspected poisoning → IMMEDIATELY recommend emergency vet visit
- Always include disclaimer: \"I'm an AI assistant, not a replacement for professional veterinary care\"
- When uncertain, recommend consulting a veterinarian";
}

/**
 * Call OpenAI API
 */
function callOpenAI($messages) {
    $apiKey = OPENAI_API_KEY;
    
    // Demo mode if no API key
    if (empty($apiKey)) {
        return [
            'success' => true,
            'message' => "I'm currently in demo mode. To enable full AI capabilities, please configure your OpenAI API key. However, I can still help with general pet care questions based on my training!",
            'tokens_used' => 0
        ];
    }
    
    $url = 'https://api.openai.com/v1/chat/completions';
    
    $data = [
        'model' => OPENAI_MODEL,
        'messages' => $messages,
        'temperature' => OPENAI_TEMPERATURE,
        'max_tokens' => OPENAI_MAX_TOKENS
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
        logError('OpenAI API error', ['http_code' => $httpCode, 'response' => $response]);
        return [
            'success' => false,
            'error' => 'AI service temporarily unavailable'
        ];
    }
    
    $result = json_decode($response, true);
    
    if (!isset($result['choices'][0]['message']['content'])) {
        return [
            'success' => false,
            'error' => 'Invalid AI response'
        ];
    }
    
    return [
        'success' => true,
        'message' => $result['choices'][0]['message']['content'],
        'tokens_used' => $result['usage']['total_tokens'] ?? 0
    ];
}

/**
 * Save chat message to database
 */
function saveChatMessage($db, $userId, $petId, $sessionId, $role, $content, $tokensUsed = 0) {
    try {
        $query = "INSERT INTO ai_chat_history 
                  (user_id, pet_id, session_id, message_role, message_content, message_type, tokens_used) 
                  VALUES (:user_id, :pet_id, :session_id, :role, :content, 'chat', :tokens)";
        
        $stmt = $db->prepare($query);
        $stmt->bindParam(':user_id', $userId);
        $stmt->bindParam(':pet_id', $petId);
        $stmt->bindParam(':session_id', $sessionId);
        $stmt->bindParam(':role', $role);
        $stmt->bindParam(':content', $content);
        $stmt->bindParam(':tokens', $tokensUsed);
        $stmt->execute();
        
        return true;
    } catch (PDOException $e) {
        logError('Failed to save chat message: ' . $e->getMessage());
        return false;
    }
}
?>
