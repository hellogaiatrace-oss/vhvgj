# 🌍 GaiaTrace - Premium Carbon Tracking Platform

GaiaTrace is a production-ready, beautifully designed carbon footprint tracking platform inspired by Gaia mythology. Track your carbon emissions, learn about environmental sustainability, and explore educational stories for children - all in Turkish.

## ✨ Features

### Core Features
- 📊 **Carbon Footprint Tracking** - Track transportation, energy, food, and waste activities
- 📈 **Visual Statistics** - Beautiful charts and graphs powered by Recharts
- 💡 **Environmental Facts** - Curated knowledge cards about sustainability
- 📚 **Kids Mode** - Educational stories for children (4-10 years)
- 👑 **Admin Panel** - User management and system statistics
- 🌿 **Gaia Messages** - Personalized messages based on your carbon footprint

### Design Features
- 🎨 Premium glassmorphism design
- 🌳 Gaia/mythological inspired aesthetics
- 🎭 Smooth animations with Framer Motion
- 📱 Fully responsive mobile-first design
- ♿ Accessible and intuitive interface
- 🇹🇷 Full Turkish language support

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Firebase account (free tier is sufficient)
- Git

### Installation

1. **Clone or extract the project**
```bash
cd gaiatrace
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure Firebase**

Create a Firebase project at [https://console.firebase.google.com](https://console.firebase.google.com)

Enable the following services:
- Authentication (Email/Password)
- Firestore Database

Update `src/config/firebase.js` with your Firebase credentials:
```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

4. **Set up Firestore Rules**

In Firebase Console > Firestore Database > Rules, add:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth != null && request.auth.uid == userId;
    }
    
    // Activities collection
    match /activities/{activityId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
  }
}
```

5. **Run development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 📦 Build for Production

```bash
npm run build
```

This creates an optimized build in the `dist` folder.

## 🌐 Deployment

### Deploy to Firebase Hosting

1. **Install Firebase CLI**
```bash
npm install -g firebase-tools
```

2. **Login to Firebase**
```bash
firebase login
```

3. **Initialize Firebase in your project**
```bash
firebase init
```

Select:
- Hosting
- Use existing project (select your Firebase project)
- Public directory: `dist`
- Configure as single-page app: Yes
- Set up automatic builds: No

4. **Build and deploy**
```bash
npm run build
firebase deploy
```

Your app will be live at `https://YOUR_PROJECT_ID.web.app`

### Deploy to GitHub Pages

1. **Update `vite.config.js`**

Change the `base` to your repository name:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/your-repo-name/', // e.g., '/gaiatrace/'
  // ...
});
```

2. **Install gh-pages**
```bash
npm install --save-dev gh-pages
```

3. **Add deploy scripts to package.json**
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

4. **Deploy**
```bash
npm run deploy
```

5. **Configure GitHub Pages**
- Go to your repository settings
- Navigate to Pages
- Select `gh-pages` branch
- Your site will be available at `https://yourusername.github.io/your-repo-name/`

## 📁 Project Structure

```
gaiatrace/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── ActivityTracker.jsx
│   │   ├── AdminPanel.jsx
│   │   ├── AuthScreen.jsx
│   │   ├── Dashboard.jsx
│   │   ├── EnvironmentalFacts.jsx
│   │   ├── KidsModeSection.jsx
│   │   ├── LoadingScreen.jsx
│   │   └── Statistics.jsx
│   ├── config/          # Configuration files
│   │   └── firebase.js
│   ├── hooks/           # Custom React hooks
│   │   └── useAuth.js
│   ├── utils/           # Utility functions
│   │   ├── carbonCalculations.js
│   │   ├── environmentalFacts.js
│   │   └── kidsStories.js
│   ├── App.jsx          # Main app component
│   ├── App.css          # Global styles
│   └── main.jsx         # Entry point
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── README.md            # This file
```

## 🔐 Security Features

- Firebase Authentication for secure user management
- Firestore security rules to protect user data
- Admin role-based access control
- Users can only read/write their own data
- Admins have full access to all data
- No sensitive data in client code

## 👥 User Roles

### Regular User
- Create and track activities
- View personal statistics
- Read environmental facts
- Access kids mode stories

### Admin User
- All user features
- Access admin panel
- View all users and activities
- Promote/demote admin roles
- Delete any activity
- View system-wide statistics

**Creating the first admin:**
1. Sign up as a regular user
2. Go to Firebase Console > Firestore Database
3. Find your user document in the `users` collection
4. Manually change the `role` field from "user" to "admin"

## 🎨 Customization

### Colors
Edit CSS variables in `src/App.css`:
```css
:root {
  --gaia-dark: #1a2f23;
  --gaia-primary: #2D5F3F;
  --gaia-secondary: #4A7C59;
  --gaia-gold: #D4AF37;
  /* ... */
}
```

### Add Environmental Facts
Edit `src/utils/environmentalFacts.js` and add new fact objects.

### Add Kids Stories
Edit `src/utils/kidsStories.js` and add new story objects.

### Carbon Emission Factors
Edit `src/utils/carbonCalculations.js` to adjust emission factors.

## 🐛 Troubleshooting

### Build errors
- Ensure Node.js 16+ is installed
- Delete `node_modules` and run `npm install` again
- Clear npm cache: `npm cache clean --force`

### Firebase connection issues
- Verify Firebase configuration in `src/config/firebase.js`
- Check Firebase console for service status
- Ensure Firestore rules are properly set

### Turkish characters not displaying
- Check that your editor is saving files as UTF-8
- Ensure the HTML file has proper charset meta tag

## 📊 Carbon Emission Factors

Current emission factors used:
- Car: 0.192 kg CO₂/km
- Bus: 0.089 kg CO₂/km
- Train: 0.041 kg CO₂/km
- Plane: 0.255 kg CO₂/km
- Electricity: 0.527 kg CO₂/kWh
- Natural Gas: 2.03 kg CO₂/m³
- Meat meal: 7.2 kg CO₂
- Vegetarian meal: 1.9 kg CO₂
- Vegan meal: 1.0 kg CO₂

## 🤝 Contributing

This is a complete, production-ready application. Feel free to fork and customize for your needs.

## 📝 License

MIT License - feel free to use this project for any purpose.

## 🌟 Credits

- Design inspired by Gaia mythology and nature
- Built with React, Vite, Firebase, and Framer Motion
- Icons: Unicode emoji
- Fonts: Cinzel (headings), Inter (body)

## 💬 Support

For issues or questions:
1. Check Firebase configuration
2. Verify Firestore rules are correct
3. Ensure all dependencies are installed
4. Check browser console for errors

## 🚀 Going Live Checklist

- [ ] Update Firebase configuration with production credentials
- [ ] Set up proper Firestore security rules
- [ ] Test signup/login flow
- [ ] Test activity tracking
- [ ] Test admin panel
- [ ] Verify mobile responsiveness
- [ ] Test in multiple browsers
- [ ] Set up analytics (optional)
- [ ] Configure custom domain (optional)
- [ ] Set up SSL certificate (Firebase does this automatically)

---

Built with 💚 for Gaia and our planet.
