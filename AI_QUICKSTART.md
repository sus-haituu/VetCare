# 🚀 VetCare AI Assistant - Quick Start Guide

Get started with VCAI (VetCare AI Assistant) in 5 minutes!

---

## 📋 Prerequisites

- VetCare application running (see main README.md)
- OpenAI API key (optional for demo mode)

---

## ⚡ Quick Setup

### Option 1: Demo Mode (No API Key Required)

The AI features work out of the box with mock responses:

1. **Start the app**: `npm start`
2. **Login** with any credentials
3. **Select a pet** from your dashboard
4. **Click the floating AI button** (bottom-right, green with pulsing dot)
5. **Try the features**:
   - Chat with VCAI
   - Check symptoms
   - Generate diet plan

**Note**: Demo mode provides realistic sample responses but doesn't use real AI.

---

### Option 2: Full AI Mode (With OpenAI)

For real AI-powered responses:

1. **Get OpenAI API Key**:
   - Go to [OpenAI Platform](https://platform.openai.com/api-keys)
   - Sign up or login
   - Create a new API key
   - Copy the key (starts with `sk-...`)

2. **Configure Environment**:
   ```bash
   # Create .env file from example
   cp .env.example .env
   
   # Edit .env and add your key
   REACT_APP_OPENAI_API_KEY=sk-your-actual-key-here
   ```

3. **Restart the app**:
   ```bash
   # Stop the server (Ctrl+C)
   npm start
   ```

4. **Verify AI is active**:
   - Open browser console
   - You should NOT see "Using mock responses" warnings
   - AI responses will be more contextual and detailed

---

## 🎯 Using AI Features

### 1. Health Tracker

**Access**: Dashboard → Health Tracker (sidebar)

**What you can do**:
- View AI-calculated health score (0-100)
- Track weight trends with charts
- Log daily health observations
- Export health reports

**Steps**:
1. Click "Health Tracker" in sidebar
2. Select a pet (if not already selected)
3. View health dashboard
4. Click "Add Health Log" to record new data
5. Watch health score update automatically

---

### 2. Symptom Checker (Triage)

**Access**: Floating AI Button → Symptoms Tab

**What you can do**:
- Report symptoms with structured form
- Get urgency classification (LOW/MONITOR/URGENT)
- Receive actionable recommendations
- Know when to visit a vet

**Steps**:
1. Click floating AI button (bottom-right)
2. Switch to "Symptoms" tab
3. Fill out the form:
   - Appetite level
   - Stool quality
   - Behavior changes
   - Select symptoms
   - Add notes
4. Click "Check Symptoms"
5. Review triage result:
   - Urgency level
   - Recommended actions
   - Vet visit timeframe
   - Confidence score

**Example Scenarios**:

**Mild Issue**:
- Appetite: Reduced
- Behavior: Normal
- Symptoms: None
- **Result**: MONITOR - Keep an eye on it

**Moderate Issue**:
- Appetite: Reduced
- Behavior: Lethargic
- Symptoms: Vomiting (once)
- **Result**: MONITOR - Vet visit within 3 days

**Emergency**:
- Behavior: Collapse
- Symptoms: Difficulty breathing
- **Result**: URGENT - Emergency vet NOW!

---

### 3. Diet Plan Generator

**Access**: Floating AI Button → Diet Plan Tab

**What you can do**:
- Get personalized 7-day meal plans
- Season-aware recommendations
- Portion sizes in grams
- Shopping lists
- Export plans as PDF/text

**Steps**:
1. Click floating AI button
2. Switch to "Diet Plan" tab
3. Click "Generate Diet Plan"
4. Wait 5-10 seconds for AI to create plan
5. Review the plan:
   - Daily meals with times
   - Portion sizes
   - Calorie counts
   - Care notes
   - Shopping list
6. Click "Export" to save

**Plan includes**:
- Breakfast, lunch, dinner suggestions
- Treats and supplements
- Season-specific adjustments
- Allergy considerations
- Medical condition accommodations

---

### 4. AI Chat

**Access**: Floating AI Button → Chat Tab

**What you can do**:
- Ask questions about pet health
- Get care advice
- Discuss symptoms
- Learn about pet nutrition

**Steps**:
1. Click floating AI button
2. Stay on "Chat" tab (default)
3. Type your question
4. Press Enter or click Send
5. Get AI response with pet context

**Example Questions**:
- "How much water should Max drink daily?"
- "Is it normal for Luna to sleep 16 hours a day?"
- "What are signs of dehydration in dogs?"
- "Can I give my cat milk?"
- "How often should I groom a Golden Retriever?"

**Quick Actions**:
- Check Symptoms → Opens triage
- Diet Plan → Generates meal plan
- Book Vet → Goes to appointments

---

## 🎨 UI Guide

### Floating AI Button
- **Location**: Bottom-right corner
- **Appearance**: Green circle with bot icon
- **Indicator**: Pulsing green dot (AI is ready)
- **Click**: Opens AI assistant modal

### AI Assistant Modal
- **Size**: Medium (600px height)
- **Tabs**: Chat, Symptoms, Diet Plan
- **Close**: X button or click outside
- **Responsive**: Works on mobile

### Health Tracker
- **Charts**: Interactive with tooltips
- **Logs Table**: Last 10 entries
- **Add Log**: Modal form
- **Export**: Downloads text report

---

## 💡 Tips & Best Practices

### For Accurate Results

1. **Be Specific**: Provide detailed symptom descriptions
2. **Log Daily**: Regular health logs improve AI accuracy
3. **Update Profile**: Keep pet info current (weight, age, etc.)
4. **Include Context**: Mention recent changes (diet, environment)
5. **Follow Up**: Log outcomes after following AI advice

### Safety Tips

1. **Always Consult Vet**: For serious symptoms
2. **Don't Self-Diagnose**: AI suggests, doesn't diagnose
3. **Emergency First**: Call vet for URGENT cases
4. **Second Opinion**: Verify AI advice with professionals
5. **Monitor Changes**: Track if symptoms improve/worsen

### Getting Better Responses

**Good Question**:
> "Max (3yo Golden Retriever, 30kg) has been drinking more water than usual for 2 days. He's eating normally and active. Should I be concerned?"

**Better Than**:
> "My dog is drinking water"

**Include**:
- Pet name and details
- Duration of symptoms
- Severity/frequency
- Other observations
- Any recent changes

---

## 🔍 Troubleshooting

### AI Not Responding

**Issue**: Chat shows "I'm having trouble..."

**Solutions**:
1. Check OpenAI API key in `.env`
2. Verify API key has credits
3. Check browser console for errors
4. Restart development server
5. Clear browser cache

---

### Demo Mode Messages

**Issue**: Seeing "This is a demo plan" or "Configure OpenAI API key"

**Cause**: No API key configured

**Solution**: Follow "Option 2: Full AI Mode" above

---

### Health Score Always 85

**Issue**: Score doesn't change

**Cause**: No health logs recorded

**Solution**: Add health logs via "Add Health Log" button

---

### Charts Not Showing

**Issue**: Blank chart areas

**Solutions**:
1. Add more health logs (need 2+ for trends)
2. Check browser console for errors
3. Verify Recharts is installed: `npm list recharts`

---

### Floating Button Not Appearing

**Issue**: No AI button visible

**Cause**: No pet selected

**Solution**: 
1. Go to Dashboard
2. Click on a pet card
3. Or go to Health Tracker and select pet
4. Button appears when pet is selected

---

## 📊 Understanding Results

### Health Score (0-100)

- **90-100**: Excellent health
- **80-89**: Good health
- **70-79**: Fair, monitor closely
- **60-69**: Needs attention
- **Below 60**: Consult vet soon

**Factors**:
- Recent symptoms
- Appetite changes
- Digestive issues
- Behavior changes
- Weight fluctuations

---

### Triage Urgency Levels

**LOW** (Green):
- Minor issues
- Normal variations
- Monitor at home
- No immediate vet needed

**MONITOR** (Yellow):
- Moderate symptoms
- Watch for changes
- Vet visit within 3-7 days
- Call if worsens

**URGENT** (Red):
- Serious symptoms
- Emergency situation
- Vet visit within 24 hours
- Or emergency clinic NOW

---

### Confidence Scores

- **80-100%**: High confidence
- **60-79%**: Moderate confidence
- **Below 60%**: Low confidence, vet recommended

Lower confidence = AI is uncertain, seek professional advice.

---

## 🎓 Learning Resources

### Understanding AI Responses

- AI uses pet profile for context
- Considers breed-specific traits
- Factors in age and medical history
- Adjusts for season and location
- References veterinary guidelines

### What AI Can Do

✅ Provide general health information
✅ Suggest when to see a vet
✅ Create personalized diet plans
✅ Track health trends
✅ Answer common questions
✅ Offer care tips

### What AI Cannot Do

❌ Diagnose medical conditions
❌ Prescribe medications
❌ Replace veterinary care
❌ Perform physical examinations
❌ Guarantee outcomes
❌ Provide emergency treatment

---

## 📞 Getting Help

### Common Questions

**Q: Is my data private?**
A: Currently stored locally in browser. No external sharing except OpenAI API calls.

**Q: How much does OpenAI API cost?**
A: GPT-4 costs ~$0.03 per 1K tokens. Typical chat: $0.01-0.05. Diet plan: $0.05-0.10.

**Q: Can I use without internet?**
A: No, AI features require internet for OpenAI API. Health Tracker works offline.

**Q: Is the advice reliable?**
A: AI provides general guidance based on veterinary knowledge, but always consult a real vet for medical decisions.

**Q: Can I save chat history?**
A: Currently no. Future update will add conversation history.

---

## 🚀 Next Steps

1. **Explore All Features**: Try chat, triage, and diet planning
2. **Log Daily**: Build health history for better insights
3. **Share with Vet**: Export reports for vet visits
4. **Provide Feedback**: Help us improve VCAI
5. **Read Full Docs**: See [AI_FEATURES.md](AI_FEATURES.md) for details

---

## 📝 Feedback

We'd love to hear about your experience:
- What features do you use most?
- What could be improved?
- Any bugs or issues?
- Feature requests?

Contact: support@vetcare.com

---

**Remember**: VCAI is a helpful tool, not a replacement for professional veterinary care. When in doubt, always consult your veterinarian! 🐾

---

**Happy pet parenting with VCAI!** 🎉
