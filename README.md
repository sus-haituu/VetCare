# 🐾 VetCare - Premier Veterinary Care Platform

[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.0-38B2AC.svg)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Proprietary-red.svg)](LICENSE)

## 🌟 Overview
VetCare is a comprehensive, full-featured veterinary care platform offering instant access to licensed veterinarians, emergency care, health records management, and 24/7 consultation services. Built with modern web technologies and featuring a dark, elegant design.

---

## ✨ Features

### 🤖 AI-Powered Health Assistant (VCAI)
- **Intelligent Chat**: Natural language conversation with pet health context
- **Symptom Triage**: AI-powered symptom checker with urgency classification (LOW/MONITOR/URGENT)
- **Personalized Diet Plans**: Season-aware, breed-specific meal planning with portion sizes
- **Health Tracking**: Visual health scores, weight trends, and comprehensive logging
- **Proactive Insights**: AI-generated health recommendations and warnings
- **Safety First**: Automatic vet escalation for emergency symptoms
- **Export Reports**: PDF/text export for vet visits

### 🔐 Authentication System
- **Role-Based Access**: Separate dashboards for pet owners and veterinarians
- **Secure Login/Signup**: With form validation and error handling
- **Protected Routes**: Automatic redirection based on authentication status
- **Session Persistence**: LocalStorage-based session management

### 🐕 Pet Owner Features
- **Pet Management**: Add, edit, and delete pet profiles with complete information
- **AI Health Tracker**: Track symptoms, weight, behavior with AI-powered insights
- **Appointment Booking**: Schedule consultations with preferred veterinarians
- **Health Records**: Access vaccination history and medical records
- **Smart Reminders**: Vaccination, medication, and grooming notifications
- **Live Consultation**: Chat with vets, AI symptom checker
- **Dashboard Analytics**: AI health scores, upcoming appointments, pet statistics
- **Floating AI Assistant**: Always-accessible AI chatbot for quick questions

### 👨‍⚕️ Veterinarian Features
- **Appointment Management**: Approve, cancel, and manage appointments
- **Patient Records**: Comprehensive patient database with search
- **Analytics Dashboard**: Charts for appointments and patient growth
- **Report Generation**: Create and download medical reports
- **Document Management**: Upload and manage patient documents
- **Today's Schedule**: Quick view of daily appointments

### 🎨 Design & UX
- **Dark Elegant Theme**: Professional black and green color scheme
- **Fully Responsive**: Mobile, tablet, and desktop optimized
- **Smooth Animations**: Framer Motion powered transitions
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Modern UI**: Clean cards, glowing effects, and intuitive navigation

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2.0** - Modern UI library
- **React Router v6** - Client-side routing
- **TailwindCSS 3.4** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **Recharts** - Chart library for analytics

### Development
- **Create React App** - Build tooling
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixing

---

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Option 1: Automated Installation (Windows)
```bash
# Double-click INSTALL_AND_RUN.bat
# Or run from command line:
INSTALL_AND_RUN.bat
```

### Option 2: Manual Installation
```bash
# 1. Navigate to project directory
cd c:\xampp\htdocs\VetCare

# 2. Install dependencies
npm install

# 3. Start development server
npm start
```

The application will automatically open at **http://localhost:3000**

### Build for Production
```bash
npm run build
```

---

## 📁 Project Structure

```
VetCare/
├── public/
│   ├── index.html              # HTML template
│   └── manifest.json           # PWA manifest
├── src/
│   ├── components/
│   │   ├── Navbar.js           # Navigation component
│   │   └── Footer.js           # Footer component
│   ├── context/
│   │   └── AuthContext.js      # Auth state management
│   ├── pages/
│   │   ├── Home.js             # Landing page
│   │   ├── Login.js            # Login page
│   │   ├── Signup.js           # Registration page
│   │   ├── UserDashboard.js    # Pet owner dashboard
│   │   ├── DoctorDashboard.js  # Vet dashboard
│   │   ├── Appointments.js     # Booking page
│   │   ├── About.js            # About page
│   │   ├── Contact.js          # Contact page
│   │   └── Chat.js             # Consultation chat
│   ├── App.js                  # Main app with routing
│   ├── index.js                # Entry point
│   └── index.css               # Global styles
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## 🎨 Design System

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Deep Black | `#0B0B0B` | Primary background |
| Soft Charcoal | `#1A1A1A` | Secondary background |
| Fresh Green | `#16A34A` | Primary accent |
| Soft Mint | `#4ADE80` | Secondary accent |
| Pure White | `#FFFFFF` | Primary text |
| Muted Gray | `#B3B3B3` | Secondary text |
| Teal | `#14B8A6` | Doctor accent |

### Typography
- **Headings**: Playfair Display (Serif, Elegant)
- **Body**: Inter (Sans-serif, Modern)

### Components
- **Buttons**: Rounded with glow effect on hover
- **Cards**: Elevated with subtle shadows
- **Inputs**: Glowing border on focus
- **Icons**: Lucide React (consistent 20-24px)

---

## 🗺️ Routes

### Public Routes
| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Landing page with features |
| `/about` | About | Company information |
| `/contact` | Contact | Contact form |
| `/appointments` | Appointments | Book appointments |
| `/login` | Login | User authentication |
| `/signup` | Signup | User registration |

### Protected Routes
| Route | Page | Access |
|-------|------|--------|
| `/user/dashboard` | User Dashboard | Pet owners only |
| `/doctor/dashboard` | Doctor Dashboard | Veterinarians only |
| `/chat` | Chat | Authenticated users |

---

## 👥 User Roles

### 🐕 Pet Owner
- Manage multiple pets
- Book and manage appointments
- Access health records
- Receive reminders
- Chat with veterinarians
- View analytics

### 👨‍⚕️ Veterinarian
- Manage appointments
- Access patient records
- View analytics and reports
- Generate medical reports
- Manage schedule
- Chat with pet owners

---

## 📱 Responsive Design

### Desktop (> 1024px)
- Fixed sidebar navigation
- 3-column grid layouts
- Full-width charts and tables

### Tablet (640px - 1024px)
- Collapsible sidebar
- 2-column grid layouts
- Touch-optimized controls

### Mobile (< 640px)
- Bottom navigation bar
- Single-column layouts
- Mobile-optimized forms
- Hamburger menu

---

## 🧪 Testing

### Test Accounts
Create any account with:
- **Email**: any@example.com
- **Password**: any password (min 6 characters)
- **Role**: Pet Owner or Veterinarian

The app uses demo mode with localStorage persistence.

---

## 📚 Documentation

- **[SETUP.md](SETUP.md)** - Detailed setup instructions
- **[QUICKSTART.md](QUICKSTART.md)** - Quick start guide
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Complete feature list
- **[FILE_STRUCTURE.txt](FILE_STRUCTURE.txt)** - File organization
- **[AI_FEATURES.md](AI_FEATURES.md)** - AI documentation

---

## 🔧 Configuration

### Environment Variables
Copy `.env.example` to `.env` and configure:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_OPENAI_API_KEY=your_openai_key_here
REACT_APP_GOOGLE_MAPS_API_KEY=your_key_here
```

**Important**: To enable full AI features (VCAI), you must configure your OpenAI API key. Without it, the app runs in demo mode with mock responses.

### AI Features Setup
1. Get an OpenAI API key from [OpenAI Platform](https://platform.openai.com/)
2. Add it to your `.env` file as `REACT_APP_OPENAI_API_KEY`
3. Restart the development server
4. AI features will now use GPT-4 for real-time responses

### Customization
Edit `tailwind.config.js` to customize colors, fonts, and spacing.

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload 'build' folder
```

### Traditional Hosting
```bash
npm run build
# Upload 'build' folder to server
```

---

## 🐛 Troubleshooting

### Common Issues

**Port 3000 in use:**
```bash
# Find and kill process
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**Dependencies not installing:**
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

**TailwindCSS not working:**
- Restart dev server after config changes
- Verify `postcss.config.js` exists
- Check `tailwind.config.js` content paths

---

## 📄 License

© 2025 VetCare. All rights reserved.

---

## 🤝 Contributing

This is a proprietary project. For inquiries, contact: info@vetcare.com

---

## 📞 Support

- **Email**: support@vetcare.com
- **Documentation**: See docs folder
- **Issues**: Check troubleshooting section

---

**Built with ❤️ for pets and their owners**
