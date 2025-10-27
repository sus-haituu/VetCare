// VetCare AI Assistant Service Layer
// Handles all AI-related operations including diet planning, symptom triage, and chat

const AI_API_KEY = process.env.REACT_APP_OPENAI_API_KEY || '';
const AI_API_URL = 'https://api.openai.com/v1/chat/completions';
const BACKEND_API_URL = process.env.REACT_APP_API_URL || 'http://localhost/VetCare/backend/api';
const USE_BACKEND = true; // Set to true to use PHP backend instead of direct OpenAI calls

class AIService {
  constructor() {
    this.model = 'gpt-4';
    this.temperature = 0.7;
  }

  /**
   * Generate a personalized diet plan for a pet
   * @param {Object} petProfile - Pet information
   * @param {Object} options - Additional options (season, location, recentLogs)
   * @returns {Promise<Object>} Diet plan with meals, calories, and recommendations
   */
  async generateDietPlan(petProfile, options = {}) {
    const { season = 'summer', location = 'India', recentLogs = [] } = options;

    const prompt = this.buildDietPlanPrompt(petProfile, season, location, recentLogs);

    try {
      const response = await this.callOpenAI(prompt, {
        temperature: 0.7,
        max_tokens: 2000,
      });

      return this.parseDietPlanResponse(response, petProfile.petId);
    } catch (error) {
      console.error('Diet plan generation failed:', error);
      return this.getFallbackDietPlan(petProfile);
    }
  }

  /**
   * Perform symptom triage and risk assessment
   * @param {Object} petProfile - Pet information
   * @param {Object} healthLog - Current health log entry
   * @returns {Promise<Object>} Triage result with urgency level and actions
   */
  async performSymptomTriage(petProfile, healthLog) {
    const prompt = this.buildTriagePrompt(petProfile, healthLog);

    try {
      const response = await this.callOpenAI(prompt, {
        temperature: 0.3, // Lower temperature for more consistent medical advice
        max_tokens: 1000,
      });

      return this.parseTriageResponse(response);
    } catch (error) {
      console.error('Symptom triage failed:', error);
      return this.getFallbackTriage();
    }
  }

  /**
   * Chat with the AI assistant
   * @param {Array} conversationHistory - Previous messages
   * @param {Object} petProfile - Pet information for context
   * @returns {Promise<string>} AI response
   */
  async chat(conversationHistory, petProfile) {
    const systemPrompt = this.buildChatSystemPrompt(petProfile);
    
    const messages = [
      { role: 'system', content: systemPrompt },
      ...conversationHistory,
    ];

    try {
      const response = await this.callOpenAI(messages, {
        temperature: 0.8,
        max_tokens: 500,
      });

      return response;
    } catch (error) {
      console.error('Chat failed:', error);
      return "I'm having trouble connecting right now. Please try again or contact a veterinarian directly if this is urgent.";
    }
  }

  /**
   * Recompute diet plan based on new logs and feedback
   * @param {Object} currentPlan - Existing diet plan
   * @param {Array} newLogs - Recent health logs
   * @param {string} ownerFeedback - Owner's feedback
   * @returns {Promise<Object>} Updated diet plan
   */
  async recomputeDietPlan(currentPlan, newLogs, ownerFeedback) {
    const prompt = this.buildRecomputePrompt(currentPlan, newLogs, ownerFeedback);

    try {
      const response = await this.callOpenAI(prompt, {
        temperature: 0.7,
        max_tokens: 1500,
      });

      return this.parseDietPlanResponse(response, currentPlan.petId);
    } catch (error) {
      console.error('Diet plan recomputation failed:', error);
      return currentPlan; // Return existing plan if update fails
    }
  }

  /**
   * Calculate health score based on recent logs
   * @param {Array} healthLogs - Recent health log entries
   * @returns {number} Health score (0-100)
   */
  calculateHealthScore(healthLogs) {
    if (!healthLogs || healthLogs.length === 0) return 85; // Default good health

    const recentLogs = healthLogs.slice(-7); // Last 7 days
    let score = 100;

    recentLogs.forEach(log => {
      // Appetite issues
      if (log.appetite === 'reduced') score -= 5;
      if (log.appetite === 'increased') score -= 2;

      // Digestive issues
      if (log.stool === 'diarrhea') score -= 8;
      if (log.stool === 'constipation') score -= 5;

      // Behavior changes
      if (log.behavior === 'lethargic') score -= 7;
      if (log.behavior === 'aggressive') score -= 6;

      // Symptoms
      if (log.symptoms && log.symptoms.length > 0) {
        score -= log.symptoms.length * 5;
      }

      // Weight changes (if available)
      if (log.weightChange && Math.abs(log.weightChange) > 0.5) {
        score -= 4;
      }
    });

    return Math.max(0, Math.min(100, score));
  }

  // ==================== PRIVATE METHODS ====================

  buildDietPlanPrompt(petProfile, season, location, recentLogs) {
    const age = this.calculateAge(petProfile.dob);
    const weightTrend = this.analyzeWeightTrend(recentLogs);

    return `You are an experienced veterinary nutritionist. Create a 7-day diet plan for the pet below. Use simple household ingredients and safe commercial brands if needed. Respect allergies and medical conditions. For each day provide 2-3 meals with portion sizes (grams), daily calories, and short notes. Also include season-specific recommendations for ${season}. Provide a short care note and a shopping list.

Pet profile:
- Species: ${petProfile.species}
- Breed: ${petProfile.breed}
- Age: ${age} years
- Weight: ${petProfile.weightKg} kg
- Activity: ${petProfile.activityLevel}
- Allergies: ${petProfile.allergies?.join(', ') || 'none'}
- Medical conditions: ${petProfile.medicalConditions?.join(', ') || 'none'}
- Neutered: ${petProfile.neutered ? 'yes' : 'no'}

Location: ${location} (season: ${season})
${weightTrend ? `Recent weight trend: ${weightTrend}` : ''}

Constraints: 
- Avoid all listed allergens
- Consider medical conditions
- Provide practical, affordable options
- Include portion sizes in grams
- Do NOT recommend prescription supplements

Format your response as JSON with this structure:
{
  "meals": [
    {"day": 1, "time": "08:00", "item": "...", "portionGrams": 250, "notes": "..."},
    ...
  ],
  "caloriesPerDay": 1100,
  "recommendations": ["...", "..."],
  "careNotes": "...",
  "shoppingList": ["...", "..."]
}`;
  }

  buildTriagePrompt(petProfile, healthLog) {
    const age = this.calculateAge(petProfile.dob);

    return `You are a veterinary triage assistant. Use the following pet data and health log. Classify urgency: LOW, MONITOR, or URGENT. Provide up to 3 immediate actions and whether a vet visit is recommended within 24 hours. Always include reasoning and confidence level (0-100%). Do NOT give medical diagnosis—only suggest actions and escalate if danger signs.

Pet profile:
- Species: ${petProfile.species}
- Breed: ${petProfile.breed}
- Age: ${age} years
- Weight: ${petProfile.weightKg} kg
- Medical conditions: ${petProfile.medicalConditions?.join(', ') || 'none'}

Health log:
- Timestamp: ${healthLog.timestamp || new Date().toISOString()}
- Appetite: ${healthLog.appetite}
- Stool: ${healthLog.stool}
- Urination: ${healthLog.urination || 'normal'}
- Behavior: ${healthLog.behavior}
- Symptoms: ${healthLog.symptoms?.join(', ') || 'none'}
- Weight: ${healthLog.weightKg || petProfile.weightKg} kg
- Notes: ${healthLog.notes || 'none'}

Format your response as JSON:
{
  "urgency": "LOW|MONITOR|URGENT",
  "actions": ["action 1", "action 2", "action 3"],
  "vetVisitRecommended": true/false,
  "timeframe": "within 24 hours|within 3 days|monitor for now",
  "reasoning": "...",
  "confidence": 85,
  "redFlags": ["flag1", "flag2"] or []
}`;
  }

  buildChatSystemPrompt(petProfile) {
    const age = this.calculateAge(petProfile.dob);

    return `You are VCAI (VetCare AI Assistant), a helpful and empathetic veterinary assistant. You're chatting with the owner of ${petProfile.name}, a ${age}-year-old ${petProfile.breed} ${petProfile.species}.

Pet details:
- Weight: ${petProfile.weightKg} kg
- Activity level: ${petProfile.activityLevel}
- Allergies: ${petProfile.allergies?.join(', ') || 'none'}
- Medical conditions: ${petProfile.medicalConditions?.join(', ') || 'none'}

Your role:
- Provide helpful, evidence-based advice
- Be empathetic and supportive
- ALWAYS recommend seeing a vet for serious symptoms
- Never diagnose or prescribe medication
- Keep responses concise (2-3 paragraphs max)
- Use simple, friendly language

IMPORTANT SAFETY RULES:
- If symptoms include: difficulty breathing, severe bleeding, collapse, seizures, suspected poisoning → IMMEDIATELY recommend emergency vet visit
- Always include disclaimer: "I'm an AI assistant, not a replacement for professional veterinary care"
- When uncertain, recommend consulting a veterinarian`;
  }

  buildRecomputePrompt(currentPlan, newLogs, ownerFeedback) {
    return `You are updating a pet's diet plan based on new health data and owner feedback.

Current plan summary:
- Daily calories: ${currentPlan.caloriesPerDay}
- Main meals: ${currentPlan.meals?.slice(0, 2).map(m => m.item).join(', ')}

Recent health logs (last 7 days):
${newLogs.map(log => `- ${log.timestamp}: Appetite: ${log.appetite}, Weight: ${log.weightKg}kg, Behavior: ${log.behavior}`).join('\n')}

Owner feedback: "${ownerFeedback}"

Based on this information, adjust the diet plan if needed. If no changes are necessary, explain why the current plan is still appropriate. Format as JSON with the same structure as the original plan, and include a "changes" field explaining what was modified and why.`;
  }

  async callOpenAI(promptOrMessages, options = {}) {
    // Check if API key is configured
    if (!AI_API_KEY || AI_API_KEY === '') {
      console.warn('OpenAI API key not configured. Using mock responses.');
      return this.getMockResponse(promptOrMessages);
    }

    const messages = Array.isArray(promptOrMessages) 
      ? promptOrMessages 
      : [{ role: 'user', content: promptOrMessages }];

    const requestBody = {
      model: this.model,
      messages,
      temperature: options.temperature || this.temperature,
      max_tokens: options.max_tokens || 1000,
    };

    const response = await fetch(AI_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${AI_API_KEY}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
  }

  parseDietPlanResponse(response, petId) {
    try {
      // Try to extract JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          planId: `plan_${Date.now()}`,
          petId,
          season: this.getCurrentSeason(),
          dateCreated: new Date().toISOString(),
          ...parsed,
          vetApprovalRequired: false,
          status: 'active',
        };
      }
    } catch (error) {
      console.error('Failed to parse diet plan response:', error);
    }

    // Fallback if parsing fails
    return this.getFallbackDietPlan({ petId });
  }

  parseTriageResponse(response) {
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
    } catch (error) {
      console.error('Failed to parse triage response:', error);
    }

    return this.getFallbackTriage();
  }

  getFallbackDietPlan(petProfile) {
    return {
      planId: `plan_${Date.now()}`,
      petId: petProfile.petId,
      season: this.getCurrentSeason(),
      dateCreated: new Date().toISOString(),
      meals: [
        { day: 1, time: '08:00', item: 'High-quality kibble', portionGrams: 200, notes: 'Morning meal' },
        { day: 1, time: '18:00', item: 'High-quality kibble', portionGrams: 200, notes: 'Evening meal' },
      ],
      caloriesPerDay: 1000,
      recommendations: ['Consult with a veterinarian for a personalized diet plan', 'Ensure fresh water is always available'],
      careNotes: 'This is a basic plan. Please consult your veterinarian for specific dietary needs.',
      shoppingList: ['High-quality dog/cat food', 'Fresh water'],
      vetApprovalRequired: true,
      status: 'pending',
    };
  }

  getFallbackTriage() {
    return {
      urgency: 'MONITOR',
      actions: ['Monitor symptoms for 24 hours', 'Ensure adequate water intake', 'Contact vet if symptoms worsen'],
      vetVisitRecommended: true,
      timeframe: 'within 3 days',
      reasoning: 'Unable to perform full assessment. Recommend veterinary consultation for safety.',
      confidence: 50,
      redFlags: [],
    };
  }

  getMockResponse(promptOrMessages) {
    // Return mock responses when API key is not configured
    const prompt = typeof promptOrMessages === 'string' 
      ? promptOrMessages 
      : promptOrMessages[promptOrMessages.length - 1]?.content || '';

    if (prompt.includes('diet plan')) {
      return JSON.stringify({
        meals: [
          { day: 1, time: '08:00', item: 'Cooked chicken and rice', portionGrams: 250, notes: 'Easy to digest' },
          { day: 1, time: '18:00', item: 'Premium kibble', portionGrams: 200, notes: 'Complete nutrition' },
        ],
        caloriesPerDay: 1100,
        recommendations: ['Ensure fresh water always available', 'Monitor weight weekly'],
        careNotes: 'This is a demo plan. Configure OpenAI API key for personalized plans.',
        shoppingList: ['Chicken breast', 'White rice', 'Premium dog food'],
      });
    }

    if (prompt.includes('triage')) {
      return JSON.stringify({
        urgency: 'MONITOR',
        actions: ['Monitor symptoms for 24 hours', 'Ensure adequate hydration', 'Keep activity light'],
        vetVisitRecommended: false,
        timeframe: 'monitor for now',
        reasoning: 'Symptoms appear mild but should be monitored. Contact vet if they worsen.',
        confidence: 75,
        redFlags: [],
      });
    }

    return "I'm currently in demo mode. To enable full AI capabilities, please configure your OpenAI API key in the .env file.";
  }

  calculateAge(dob) {
    if (!dob) return 0;
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  analyzeWeightTrend(logs) {
    if (!logs || logs.length < 2) return null;
    
    const recentLogs = logs.slice(-7).filter(log => log.weightKg);
    if (recentLogs.length < 2) return null;

    const firstWeight = recentLogs[0].weightKg;
    const lastWeight = recentLogs[recentLogs.length - 1].weightKg;
    const change = lastWeight - firstWeight;

    if (Math.abs(change) < 0.3) return 'stable';
    return change > 0 ? `gaining (${change.toFixed(1)}kg)` : `losing (${Math.abs(change).toFixed(1)}kg)`;
  }

  getCurrentSeason() {
    const month = new Date().getMonth();
    if (month >= 2 && month <= 4) return 'spring';
    if (month >= 5 && month <= 7) return 'summer';
    if (month >= 8 && month <= 10) return 'autumn';
    return 'winter';
  }
}

export default new AIService();
