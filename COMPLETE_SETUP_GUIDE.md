# 🚀 VetCare Complete Setup Guide

## Full Stack AI-Powered Veterinary Platform

This guide will help you set up the complete VetCare application with React frontend, PHP backend, MySQL database, and AI features.

---

## 📋 System Requirements

### Software Required
- **Node.js**: v14 or higher ([Download](https://nodejs.org/))
- **XAMPP**: Latest version ([Download](https://www.apachefriends.org/))
  - Includes: Apache, MySQL, PHP 7.4+
- **Git**: For version control (optional)
- **VS Code**: Recommended IDE

### API Keys (Optional but Recommended)
- **OpenAI API Key**: For full AI features ([Get Key](https://platform.openai.com/))

---

## 🎯 Quick Start (5 Minutes)

### Step 1: Start XAMPP
1. Open XAMPP Control Panel
2. Start **Apache** server
3. Start **MySQL** database
4. Verify: Green indicators for both services

### Step 2: Setup Database
1. Open browser: `http://localhost/phpmyadmin`
2. Click "Import" tab
3. Choose file: `VetCare/backend/database/vetcare.sql`
4. Click "Go"
5. Verify: Database `vetcare_db` created with 12 tables

### Step 3: Configure Backend
1. Open: `VetCare/backend/config/config.php`
2. Add OpenAI API key (line 28):
   ```php
   define('OPENAI_API_KEY', 'sk-your-actual-api-key-here');
   ```
3. Save file

### Step 4: Start Frontend
1. Open terminal in `VetCare` folder
2. Run: `npm start`
3. Wait for browser to open at `http://localhost:3000`

### Step 5: Test Application
1. Click "Sign Up"
2. Create account (any email/password)
3. Add a pet
4. Try AI features!

---

## 📦 Detailed Installation

### Part 1: Database Setup

#### Option A: Using phpMyAdmin (Recommended)
```
1. Open: http://localhost/phpmyadmin
2. Click "New" to create database
3. Name: vetcare_db
4. Collation: utf8mb4_unicode_ci
5. Click "Import" tab
6. Select file: backend/database/vetcare.sql
7. Click "Go"
8. Success! Database created with sample data
```

#### Option B: Using MySQL Command Line
```bash
# Navigate to XAMPP MySQL bin folder
cd C:\xampp\mysql\bin

# Login to MySQL
mysql -u root -p

# Create database
CREATE DATABASE vetcare_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

# Import schema
USE vetcare_db;
SOURCE C:/xampp/htdocs/VetCare/backend/database/vetcare.sql;

# Verify
SHOW TABLES;
# Should show 12 tables

# Exit
EXIT;
```

### Part 2: Backend Configuration

#### 1. Database Connection
Edit `backend/config/database.php`:
```php
private $host = "localhost";
private $db_name = "vetcare_db";
private $username = "root";
private $password = "";  // Leave empty for default XAMPP
```

#### 2. Application Settings
Edit `backend/config/config.php`:

```php
// OpenAI API Key (REQUIRED for full AI features)
define('OPENAI_API_KEY', 'sk-your-key-here');

// JWT Secret (CHANGE IN PRODUCTION!)
define('JWT_SECRET_KEY', 'your-unique-secret-key-12345');

// CORS (adjust if needed)
header("Access-Control-Allow-Origin: http://localhost:3000");
```

#### 3. Create Required Directories
```bash
# In VetCare/backend folder
mkdir uploads
mkdir logs

# Set permissions (Windows: right-click > Properties > Security)
# Or in Git Bash:
chmod 777 uploads
chmod 777 logs
```

#### 4. Test Backend API
Open browser:
```
http://localhost/VetCare/backend/api/auth/login.php
```

Should see:
```json
{
  "success": false,
  "message": "Method not allowed"
}
```
This is correct! (GET not allowed, only POST)

### Part 3: Frontend Setup

#### 1. Install Dependencies
```bash
# Navigate to VetCare folder
cd C:\xampp\htdocs\VetCare

# Install packages (takes 2-3 minutes)
npm install

# Verify installation
npm list --depth=0
```

#### 2. Environment Configuration
Create `.env` file in VetCare root:
```env
# React App
REACT_APP_API_URL=http://localhost/VetCare/backend/api
REACT_APP_OPENAI_API_KEY=sk-your-key-here

# Optional
REACT_APP_NAME=VetCare
REACT_APP_VERSION=1.0.0
```

#### 3. Start Development Server
```bash
npm start
```

Browser should automatically open to `http://localhost:3000`

If not, manually open: `http://localhost:3000`

---

## 🔧 Configuration Options

### Frontend Configuration

**File**: `src/services/aiService.js`
```javascript
// Line 6-7: Configure AI model
const AI_API_KEY = process.env.REACT_APP_OPENAI_API_KEY || '';
const AI_API_URL = 'https://api.openai.com/v1/chat/completions';

// Line 11-13: Adjust AI parameters
this.model = 'gpt-4';           // or 'gpt-3.5-turbo' for lower cost
this.temperature = 0.7;         // 0.0-1.0 (higher = more creative)
```

### Backend Configuration

**File**: `backend/config/config.php`
```php
// AI Settings
define('OPENAI_MODEL', 'gpt-4');          // AI model to use
define('OPENAI_MAX_TOKENS', 2000);        // Max response length
define('OPENAI_TEMPERATURE', 0.7);        // Creativity level

// Security
define('JWT_EXPIRATION', 86400);          // Token expiry (24 hours)

// File Uploads
define('MAX_FILE_SIZE', 5242880);         // 5MB max file size
```

---

## 🧪 Testing the Installation

### 1. Test Database
```sql
-- In phpMyAdmin, run this query:
SELECT * FROM users;

-- Should show 3 default users:
-- admin@vetcare.com
-- sarah.mitchell@vetcare.com
-- james.cooper@vetcare.com
```

### 2. Test Backend API

**Using Browser** (GET requests):
```
http://localhost/VetCare/backend/api/pets/get_pets.php?user_id=1
```

**Using cURL** (POST requests):
```bash
# Test Login
curl -X POST http://localhost/VetCare/backend/api/auth/login.php ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"admin@vetcare.com\",\"password\":\"admin123\"}"
```

### 3. Test Frontend

1. **Homepage**: Should load with dark theme
2. **Sign Up**: Create new account
3. **Login**: Use created account
4. **Dashboard**: Should show welcome message
5. **Add Pet**: Create a pet profile
6. **Health Tracker**: View health dashboard
7. **AI Assistant**: Click floating button (bottom-right)
8. **Chat**: Send a message to AI
9. **Symptom Checker**: Fill form and get triage
10. **Diet Plan**: Generate personalized plan

### 4. Test AI Features

**Demo Mode** (No API Key):
- AI responds with mock data
- All UI features work
- Good for testing interface

**Full AI Mode** (With API Key):
- Real GPT-4 responses
- Personalized advice
- Context-aware conversations

---

## 🔍 Troubleshooting

### Database Issues

**Error: "Database connection failed"**
```
Solution:
1. Check MySQL is running in XAMPP
2. Verify database name: vetcare_db
3. Check credentials in backend/config/database.php
4. Test connection in phpMyAdmin
```

**Error: "Table doesn't exist"**
```
Solution:
1. Re-import vetcare.sql
2. Verify all 12 tables created
3. Check table names (case-sensitive on Linux)
```

### Backend Issues

**Error: "CORS policy blocked"**
```
Solution:
1. Check backend/config/config.php
2. Verify CORS headers:
   header("Access-Control-Allow-Origin: http://localhost:3000");
3. Restart Apache server
```

**Error: "OpenAI API error"**
```
Solution:
1. Verify API key is correct
2. Check API credits at platform.openai.com
3. Test with demo mode (remove API key)
4. Check error logs: backend/logs/error.log
```

**Error: "Method not allowed"**
```
This is normal for GET requests on POST endpoints
Use proper HTTP method (POST for login, register, etc.)
```

### Frontend Issues

**Error: "npm install fails"**
```
Solution:
1. Delete node_modules folder
2. Delete package-lock.json
3. Run: npm cache clean --force
4. Run: npm install
```

**Error: "Port 3000 already in use"**
```
Solution:
1. Find process: netstat -ano | findstr :3000
2. Kill process: taskkill /PID <PID> /F
3. Or use different port: PORT=3001 npm start
```

**Error: "Module not found"**
```
Solution:
1. Verify package.json exists
2. Run: npm install
3. Check import paths in code
4. Restart dev server
```

### AI Features Issues

**AI always in demo mode**
```
Solution:
1. Add API key to backend/config/config.php
2. Add API key to frontend .env file
3. Restart both servers
4. Check browser console for errors
```

**Slow AI responses**
```
Normal behavior:
- First response: 5-10 seconds
- Subsequent: 3-5 seconds
- Diet plans: 10-15 seconds

If slower:
- Check internet connection
- Verify OpenAI service status
- Consider using gpt-3.5-turbo (faster, cheaper)
```

---

## 📊 Default Credentials

### Admin Account
```
Email: admin@vetcare.com
Password: admin123
Role: Admin
```

### Doctor Accounts
```
Email: sarah.mitchell@vetcare.com
Password: admin123
Role: Doctor

Email: james.cooper@vetcare.com
Password: admin123
Role: Doctor
```

**Note**: Change these passwords in production!

---

## 🚀 Production Deployment

### Pre-Deployment Checklist

- [ ] Change all default passwords
- [ ] Update JWT secret key
- [ ] Set APP_ENV to 'production'
- [ ] Disable error display
- [ ] Enable HTTPS
- [ ] Set up SSL certificate
- [ ] Configure firewall
- [ ] Set up backups
- [ ] Configure email service
- [ ] Set up monitoring
- [ ] Test all features
- [ ] Load testing
- [ ] Security audit

### Recommended Hosting

**Frontend**:
- Vercel (Recommended)
- Netlify
- AWS S3 + CloudFront

**Backend**:
- DigitalOcean
- AWS EC2
- Heroku
- Shared hosting with PHP/MySQL

**Database**:
- AWS RDS
- DigitalOcean Managed Database
- MySQL on VPS

---

## 📚 Additional Documentation

- **Frontend**: [AI_FEATURES.md](AI_FEATURES.md)
- **Backend**: [backend/README.md](backend/README.md)
- **Quick Start**: [AI_QUICKSTART.md](AI_QUICKSTART.md)
- **Examples**: [USAGE_EXAMPLES.md](USAGE_EXAMPLES.md)
- **Database**: [backend/database/vetcare.sql](backend/database/vetcare.sql)

---

## 🎓 Learning Resources

### For Developers

**React**:
- [React Documentation](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [TailwindCSS](https://tailwindcss.com/)

**PHP**:
- [PHP Manual](https://www.php.net/manual/en/)
- [PDO Tutorial](https://phpdelusions.net/pdo)
- [RESTful API Design](https://restfulapi.net/)

**MySQL**:
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Database Design](https://www.guru99.com/database-design.html)

**AI**:
- [OpenAI API Docs](https://platform.openai.com/docs)
- [Prompt Engineering](https://www.promptingguide.ai/)

---

## 🔐 Security Best Practices

### Development
- Use `.env` files for secrets
- Never commit API keys
- Use HTTPS in production
- Validate all inputs
- Sanitize outputs
- Use prepared statements

### Production
- Change all default credentials
- Enable rate limiting
- Set up WAF (Web Application Firewall)
- Regular security audits
- Keep dependencies updated
- Monitor for vulnerabilities
- Implement logging
- Set up alerts

---

## 📞 Getting Help

### Resources
1. Check documentation files
2. Review error logs
3. Search GitHub issues
4. Stack Overflow
5. Contact support

### Support Channels
- **Email**: support@vetcare.com
- **Documentation**: See docs folder
- **Issues**: Check troubleshooting section

---

## ✅ Verification Checklist

After setup, verify:

- [ ] XAMPP Apache running (green)
- [ ] XAMPP MySQL running (green)
- [ ] Database `vetcare_db` exists
- [ ] 12 tables created successfully
- [ ] Backend API accessible
- [ ] Frontend loads at localhost:3000
- [ ] Can create account
- [ ] Can login
- [ ] Can add pet
- [ ] Health Tracker works
- [ ] AI button appears
- [ ] Chat responds (demo or real)
- [ ] Symptom checker works
- [ ] Diet plan generates
- [ ] No console errors

---

## 🎉 Success!

If all checks pass, your VetCare application is fully operational!

**Next Steps**:
1. Explore all features
2. Add real pet data
3. Test AI capabilities
4. Customize for your needs
5. Deploy to production

---

**Built with ❤️ for pets and their owners**

*Last Updated: October 27, 2025*
