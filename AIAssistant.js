import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MessageCircle,
  X,
  Send,
  Activity,
  Utensils,
  AlertTriangle,
  Calendar,
  TrendingUp,
  FileText,
  ChevronRight,
  Bot,
  User as UserIcon,
} from 'lucide-react';
import aiService from '../services/aiService';

const AIAssistant = ({ petProfile, onClose, initialMode = 'chat' }) => {
  const [mode, setMode] = useState(initialMode); // chat, triage, diet, health
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [triageResult, setTriageResult] = useState(null);
  const [dietPlan, setDietPlan] = useState(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Initial greeting
    if (messages.length === 0) {
      setMessages([
        {
          role: 'assistant',
          content: `Hello! I'm VCAI, your VetCare AI Assistant. I'm here to help you with ${petProfile.name}'s health and wellness. How can I assist you today?`,
          timestamp: new Date(),
        },
      ]);
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      role: 'user',
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      const conversationHistory = [...messages, userMessage].map(msg => ({
        role: msg.role,
        content: msg.content,
      }));

      const response = await aiService.chat(conversationHistory, petProfile);

      const assistantMessage = {
        role: 'assistant',
        content: response,
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: "I'm having trouble responding right now. Please try again or contact a veterinarian if this is urgent.",
          timestamp: new Date(),
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = async (action) => {
    switch (action) {
      case 'symptom-check':
        setMode('triage');
        break;
      case 'diet-plan':
        setMode('diet');
        await generateDietPlan();
        break;
      case 'health-score':
        setMode('health');
        break;
      case 'book-vet':
        window.location.href = '/appointments';
        break;
      default:
        break;
    }
  };

  const performTriage = async (healthLog) => {
    setIsLoading(true);
    try {
      const result = await aiService.performSymptomTriage(petProfile, healthLog);
      setTriageResult(result);
    } catch (error) {
      console.error('Triage error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const generateDietPlan = async () => {
    setIsLoading(true);
    try {
      const plan = await aiService.generateDietPlan(petProfile, {
        season: aiService.getCurrentSeason(),
        location: 'India',
      });
      setDietPlan(plan);
    } catch (error) {
      console.error('Diet plan error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const renderChatMode = () => (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`flex items-start space-x-2 max-w-[80%] ${
                msg.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-primary-accent' : 'bg-doctor'
                }`}
              >
                {msg.role === 'user' ? (
                  <UserIcon size={16} className="text-white" />
                ) : (
                  <Bot size={16} className="text-white" />
                )}
              </div>
              <div
                className={`px-4 py-3 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-primary-accent text-white'
                    : msg.isError
                    ? 'bg-error/20 text-error border border-error'
                    : 'bg-primary-secondary text-text-primary'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                <span className="text-xs opacity-60 mt-1 block">
                  {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-primary-secondary px-4 py-3 rounded-2xl">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-primary-accent rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-primary-accent rounded-full animate-bounce delay-100"></div>
                <div className="w-2 h-2 bg-primary-accent rounded-full animate-bounce delay-200"></div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="px-4 py-2 border-t border-primary-secondary">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleQuickAction('symptom-check')}
            className="px-3 py-1.5 bg-primary-secondary hover:bg-primary-accent/20 text-text-secondary hover:text-primary-accent rounded-full text-xs transition-colors flex items-center space-x-1"
          >
            <AlertTriangle size={14} />
            <span>Check Symptoms</span>
          </button>
          <button
            onClick={() => handleQuickAction('diet-plan')}
            className="px-3 py-1.5 bg-primary-secondary hover:bg-primary-accent/20 text-text-secondary hover:text-primary-accent rounded-full text-xs transition-colors flex items-center space-x-1"
          >
            <Utensils size={14} />
            <span>Diet Plan</span>
          </button>
          <button
            onClick={() => handleQuickAction('book-vet')}
            className="px-3 py-1.5 bg-primary-secondary hover:bg-primary-accent/20 text-text-secondary hover:text-primary-accent rounded-full text-xs transition-colors flex items-center space-x-1"
          >
            <Calendar size={14} />
            <span>Book Vet</span>
          </button>
        </div>
      </div>

      {/* Input */}
      <div className="p-4 border-t border-primary-secondary">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 bg-primary-secondary text-text-primary rounded-full focus:outline-none focus:ring-2 focus:ring-primary-accent"
            disabled={isLoading}
          />
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !inputMessage.trim()}
            className="px-6 py-3 gradient-bg text-white rounded-full hover:shadow-glow transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );

  const renderTriageMode = () => (
    <div className="p-6 overflow-y-auto">
      <h3 className="text-xl font-heading font-bold text-text-primary mb-4">
        Symptom Checker
      </h3>
      
      <TriageForm petProfile={petProfile} onSubmit={performTriage} isLoading={isLoading} />

      {triageResult && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6"
        >
          <TriageResult result={triageResult} />
        </motion.div>
      )}

      <button
        onClick={() => setMode('chat')}
        className="mt-4 text-primary-accent hover:text-primary-accentHover flex items-center space-x-1"
      >
        <ChevronRight size={16} className="rotate-180" />
        <span>Back to Chat</span>
      </button>
    </div>
  );

  const renderDietMode = () => (
    <div className="p-6 overflow-y-auto">
      <h3 className="text-xl font-heading font-bold text-text-primary mb-4">
        Personalized Diet Plan
      </h3>

      {!dietPlan && !isLoading && (
        <button
          onClick={generateDietPlan}
          className="w-full px-6 py-3 gradient-bg text-white rounded-lg hover:shadow-glow transition-all"
        >
          Generate Diet Plan
        </button>
      )}

      {isLoading && (
        <div className="text-center py-8">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-primary-accent mx-auto mb-4"></div>
          <p className="text-text-secondary">Creating personalized diet plan...</p>
        </div>
      )}

      {dietPlan && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <DietPlanView plan={dietPlan} petProfile={petProfile} />
        </motion.div>
      )}

      <button
        onClick={() => setMode('chat')}
        className="mt-4 text-primary-accent hover:text-primary-accentHover flex items-center space-x-1"
      >
        <ChevronRight size={16} className="rotate-180" />
        <span>Back to Chat</span>
      </button>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-primary-bg">
      {/* Header */}
      <div className="px-6 py-4 border-b border-primary-secondary flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-bg rounded-full flex items-center justify-center">
            <Bot size={20} className="text-white" />
          </div>
          <div>
            <h2 className="text-lg font-heading font-bold text-text-primary">
              VCAI Assistant
            </h2>
            <p className="text-xs text-text-secondary">
              Helping {petProfile.name} stay healthy
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-text-secondary hover:text-text-primary transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {/* Mode Tabs */}
      <div className="px-6 py-3 border-b border-primary-secondary flex space-x-2 overflow-x-auto">
        {[
          { id: 'chat', label: 'Chat', icon: MessageCircle },
          { id: 'triage', label: 'Symptoms', icon: AlertTriangle },
          { id: 'diet', label: 'Diet Plan', icon: Utensils },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setMode(tab.id)}
            className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors whitespace-nowrap ${
              mode === tab.id
                ? 'bg-primary-accent text-white'
                : 'bg-primary-secondary text-text-secondary hover:text-text-primary'
            }`}
          >
            <tab.icon size={16} />
            <span className="text-sm font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {mode === 'chat' && renderChatMode()}
        {mode === 'triage' && renderTriageMode()}
        {mode === 'diet' && renderDietMode()}
      </div>

      {/* Disclaimer */}
      <div className="px-6 py-3 bg-primary-secondary/50 border-t border-primary-secondary">
        <p className="text-xs text-text-secondary text-center">
          ⚠️ VCAI is an AI assistant, not a replacement for professional veterinary care.
          Always consult a licensed veterinarian for medical decisions.
        </p>
      </div>
    </div>
  );
};

// Triage Form Component
const TriageForm = ({ petProfile, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    appetite: 'normal',
    stool: 'normal',
    urination: 'normal',
    behavior: 'normal',
    symptoms: [],
    weightKg: petProfile.weightKg,
    notes: '',
  });

  const symptomOptions = [
    'vomiting',
    'diarrhea',
    'coughing',
    'sneezing',
    'limping',
    'scratching',
    'lethargy',
    'loss of appetite',
    'excessive thirst',
    'difficulty breathing',
  ];

  const handleSymptomToggle = (symptom) => {
    setFormData(prev => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter(s => s !== symptom)
        : [...prev.symptoms, symptom],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Appetite
        </label>
        <select
          value={formData.appetite}
          onChange={(e) => setFormData({ ...formData, appetite: e.target.value })}
          className="w-full px-4 py-2 bg-primary-secondary text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-accent"
        >
          <option value="normal">Normal</option>
          <option value="reduced">Reduced</option>
          <option value="increased">Increased</option>
          <option value="none">No appetite</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Stool Quality
        </label>
        <select
          value={formData.stool}
          onChange={(e) => setFormData({ ...formData, stool: e.target.value })}
          className="w-full px-4 py-2 bg-primary-secondary text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-accent"
        >
          <option value="normal">Normal</option>
          <option value="diarrhea">Diarrhea</option>
          <option value="constipation">Constipation</option>
          <option value="bloody">Bloody</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Behavior
        </label>
        <select
          value={formData.behavior}
          onChange={(e) => setFormData({ ...formData, behavior: e.target.value })}
          className="w-full px-4 py-2 bg-primary-secondary text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-accent"
        >
          <option value="normal">Normal</option>
          <option value="lethargic">Lethargic</option>
          <option value="aggressive">Aggressive</option>
          <option value="anxious">Anxious</option>
          <option value="hyperactive">Hyperactive</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Symptoms (select all that apply)
        </label>
        <div className="grid grid-cols-2 gap-2">
          {symptomOptions.map((symptom) => (
            <button
              key={symptom}
              type="button"
              onClick={() => handleSymptomToggle(symptom)}
              className={`px-3 py-2 rounded-lg text-sm transition-colors ${
                formData.symptoms.includes(symptom)
                  ? 'bg-primary-accent text-white'
                  : 'bg-primary-secondary text-text-secondary hover:bg-primary-accent/20'
              }`}
            >
              {symptom}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-primary mb-2">
          Additional Notes
        </label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          rows={3}
          className="w-full px-4 py-2 bg-primary-secondary text-text-primary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-accent"
          placeholder="Any other observations..."
        />
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full px-6 py-3 gradient-bg text-white rounded-lg hover:shadow-glow transition-all disabled:opacity-50"
      >
        {isLoading ? 'Analyzing...' : 'Check Symptoms'}
      </button>
    </form>
  );
};

// Triage Result Component
const TriageResult = ({ result }) => {
  const urgencyColors = {
    LOW: 'bg-green-500/20 text-green-400 border-green-500',
    MONITOR: 'bg-yellow-500/20 text-yellow-400 border-yellow-500',
    URGENT: 'bg-red-500/20 text-red-400 border-red-500',
  };

  return (
    <div className="bg-primary-secondary rounded-lg p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h4 className="text-lg font-heading font-bold text-text-primary">
          Assessment Result
        </h4>
        <span
          className={`px-4 py-1.5 rounded-full text-sm font-semibold border ${
            urgencyColors[result.urgency]
          }`}
        >
          {result.urgency}
        </span>
      </div>

      <div>
        <p className="text-sm text-text-secondary mb-2">Recommended Actions:</p>
        <ul className="space-y-2">
          {result.actions.map((action, idx) => (
            <li key={idx} className="flex items-start space-x-2">
              <ChevronRight size={16} className="text-primary-accent mt-0.5 flex-shrink-0" />
              <span className="text-sm text-text-primary">{action}</span>
            </li>
          ))}
        </ul>
      </div>

      {result.vetVisitRecommended && (
        <div className="bg-primary-accent/10 border border-primary-accent rounded-lg p-4">
          <p className="text-sm text-primary-accent font-medium">
            ⚕️ Veterinary visit recommended {result.timeframe}
          </p>
        </div>
      )}

      {result.redFlags && result.redFlags.length > 0 && (
        <div className="bg-error/10 border border-error rounded-lg p-4">
          <p className="text-sm text-error font-medium mb-2">⚠️ Red Flags Detected:</p>
          <ul className="space-y-1">
            {result.redFlags.map((flag, idx) => (
              <li key={idx} className="text-sm text-error">• {flag}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="pt-4 border-t border-primary-secondary/50">
        <p className="text-xs text-text-secondary">{result.reasoning}</p>
        <p className="text-xs text-text-secondary mt-2">
          Confidence: {result.confidence}%
        </p>
      </div>

      {result.urgency === 'URGENT' && (
        <a
          href="tel:+1234567890"
          className="block w-full px-6 py-3 bg-error text-white rounded-lg text-center font-semibold hover:bg-error/90 transition-colors"
        >
          Call Emergency Vet Now
        </a>
      )}
    </div>
  );
};

// Diet Plan View Component
const DietPlanView = ({ plan, petProfile }) => {
  const exportToPDF = () => {
    // Simple export - in production, use jsPDF or similar
    const content = `
VetCare Diet Plan for ${petProfile.name}
Generated: ${new Date(plan.dateCreated).toLocaleDateString()}
Season: ${plan.season}

Daily Calories: ${plan.caloriesPerDay} kcal

Meals:
${plan.meals.map(m => `${m.time} - ${m.item} (${m.portionGrams}g)\n${m.notes || ''}`).join('\n\n')}

Recommendations:
${plan.recommendations.map(r => `• ${r}`).join('\n')}

Care Notes:
${plan.careNotes}

Shopping List:
${plan.shoppingList.map(item => `• ${item}`).join('\n')}
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `diet-plan-${petProfile.name}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="bg-primary-secondary rounded-lg p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="text-lg font-heading font-bold text-text-primary">
              7-Day Diet Plan
            </h4>
            <p className="text-sm text-text-secondary">
              {plan.caloriesPerDay} kcal/day • {plan.season}
            </p>
          </div>
          <button
            onClick={exportToPDF}
            className="px-4 py-2 bg-primary-accent text-white rounded-lg hover:bg-primary-accentHover transition-colors flex items-center space-x-2"
          >
            <FileText size={16} />
            <span>Export</span>
          </button>
        </div>

        <div className="space-y-3">
          {plan.meals.slice(0, 6).map((meal, idx) => (
            <div key={idx} className="bg-primary-bg rounded-lg p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold text-primary-accent">
                  {meal.time}
                </span>
                <span className="text-xs text-text-secondary">
                  {meal.portionGrams}g
                </span>
              </div>
              <p className="text-sm text-text-primary font-medium">{meal.item}</p>
              {meal.notes && (
                <p className="text-xs text-text-secondary mt-1">{meal.notes}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-primary-secondary rounded-lg p-4">
        <h5 className="text-sm font-semibold text-text-primary mb-2">
          Recommendations
        </h5>
        <ul className="space-y-1">
          {plan.recommendations.map((rec, idx) => (
            <li key={idx} className="text-sm text-text-secondary flex items-start space-x-2">
              <ChevronRight size={14} className="text-primary-accent mt-0.5 flex-shrink-0" />
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      {plan.careNotes && (
        <div className="bg-primary-accent/10 border border-primary-accent rounded-lg p-4">
          <p className="text-sm text-text-primary">{plan.careNotes}</p>
        </div>
      )}

      {plan.vetApprovalRequired && (
        <div className="bg-yellow-500/10 border border-yellow-500 rounded-lg p-4">
          <p className="text-sm text-yellow-400">
            ⚠️ This plan requires veterinary approval before implementation
          </p>
        </div>
      )}
    </div>
  );
};

export default AIAssistant;
