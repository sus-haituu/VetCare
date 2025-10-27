# VetCare - Setup Guide

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation Steps

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```
   The application will open at [http://localhost:3000](http://localhost:3000)

3. **Build for Production**
   ```bash
   npm run build
   ```

## 📋 Project Structure

```
VetCare/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Navbar.js          # Navigation bar with role-based menu
│   │   └── Footer.js          # Footer with links and contact info
│   ├── context/
│   │   └── AuthContext.js     # Authentication state management
│   ├── pages/
│   │   ├── Home.js            # Landing page with hero and features
│   │   ├── Login.js           # Login page with role selection
│   │   ├── Signup.js          # Registration page
│   │   ├── UserDashboard.js   # Pet owner dashboard
│   │   ├── DoctorDashboard.js # Veterinarian dashboard
│   │   ├── Appointments.js    # Appointment booking page
│   │   ├── About.js           # About page
│   │   ├── Contact.js         # Contact form page
│   │   └── Chat.js            # Consultation chat page
│   ├── App.js                 # Main app with routing
│   ├── index.js               # Entry point
│   └── index.css              # Global styles with Tailwind
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Design System

### Color Palette
- **Primary Background**: `#0B0B0B` (Deep Black)
- **Secondary Background**: `#1A1A1A` (Soft Charcoal)
- **Primary Accent**: `#16A34A` (Fresh Green)
- **Secondary Accent**: `#4ADE80` (Soft Mint Green)
- **Text Primary**: `#FFFFFF` (Pure White)
- **Text Secondary**: `#B3B3B3` (Muted Gray)
- **Doctor Accent**: `#14B8A6` (Teal)

### Typography
- **Headings**: Playfair Display (Serif)
- **Body**: Inter (Sans-serif)

## 🔐 Authentication Flow

### Test Credentials
You can use any email/password combination for testing. The app uses localStorage for demo purposes.

### User Roles
1. **Pet Owner** (`role: 'user'`)
   - Access to User Dashboard
   - Pet management
   - Appointment booking
   - Health records
   - Consultation chat

2. **Veterinarian** (`role: 'doctor'`)
   - Access to Doctor Dashboard
   - Appointment management
   - Patient records
   - Reports and analytics

## 📱 Features

### Landing Page (/)
- Hero section with CTA buttons
- Features overview
- Services showcase
- Veterinarian profiles
- Testimonials
- Emergency care section
- Stats and achievements

### User Dashboard (/user/dashboard)
- Pet management (Add, Edit, Delete)
- Upcoming appointments
- Health records access
- Reminders and notifications
- Quick stats overview
- Profile settings

### Doctor Dashboard (/doctor/dashboard)
- Appointment management (Approve/Cancel)
- Patient list with medical history
- Analytics and charts
- Report generation
- Profile management

### Appointments (/appointments)
- Veterinarian selection
- Date and time picker
- Available time slots
- Booking form
- Confirmation modal

### Chat (/chat)
- Real-time messaging interface
- Available vets sidebar
- AI symptom checker
- Voice and video call options
- File attachment support

### About (/about)
- Mission statement
- Core values
- Team profiles
- Company stats

### Contact (/contact)
- Contact form
- Contact information
- Social media links
- Emergency hotline
- Map integration placeholder

## 🛠️ Tech Stack

- **Frontend**: React 18
- **Styling**: TailwindCSS 3.4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Charts**: Recharts
- **Routing**: React Router v6
- **State Management**: React Context API

## 🎯 Key Features

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Mobile bottom navigation for dashboards
- Collapsible sidebar on tablets

### Animations
- Smooth page transitions
- Hover effects with scale and glow
- Fade-in animations on scroll
- Loading states

### Accessibility
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus states
- Color contrast compliance

## 🔧 Customization

### Changing Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        accent: '#YOUR_COLOR',
        // ...
      }
    }
  }
}
```

### Adding New Pages
1. Create component in `src/pages/`
2. Add route in `src/App.js`
3. Update navigation in `src/components/Navbar.js`

## 📦 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload 'build' folder to Netlify
```

### Traditional Hosting
```bash
npm run build
# Upload contents of 'build' folder to your server
```

## 🐛 Troubleshooting

### TailwindCSS not working
- Ensure `postcss.config.js` exists
- Check `tailwind.config.js` content paths
- Restart dev server after config changes

### Routes not working
- Ensure React Router is properly installed
- Check for typos in route paths
- Verify BrowserRouter is wrapping the app

### Build errors
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear cache: `npm cache clean --force`

## 📞 Support

For issues or questions:
- Email: support@vetcare.com
- GitHub: [Your Repository]

## 📄 License

© 2025 VetCare. All rights reserved.
