# ⚡ Quick Start Guide

Get GaiaTrace running in 5 minutes!

## Prerequisites
- Node.js 16 or higher
- npm (comes with Node.js)
- A Firebase account (free)

## Step 1: Install Dependencies (1 minute)

```bash
cd gaiatrace
npm install
```

## Step 2: Set Up Firebase (2 minutes)

### A. Create Firebase Project
1. Go to https://console.firebase.google.com
2. Click "Add Project"
3. Name it "GaiaTrace"
4. Disable Analytics (optional)
5. Click "Create"

### B. Enable Services

**Authentication:**
1. Go to Authentication → Get Started
2. Enable "Email/Password"
3. Save

**Firestore:**
1. Go to Firestore Database → Create Database
2. Start in "Production Mode"
3. Choose location
4. Create

### C. Set Security Rules
In Firestore → Rules, paste this and click Publish:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        (request.auth.uid == userId || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
    match /activities/{activityId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      allow update, delete: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
  }
}
```

### D. Get Your Config
1. Click ⚙️ (gear icon) → Project Settings
2. Scroll to "Your apps"
3. Click </> (Web)
4. Register app as "GaiaTrace"
5. Copy the firebaseConfig object

### E. Update Your App
Open `src/config/firebase.js` and replace:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

## Step 3: Run the App (30 seconds)

```bash
npm run dev
```

Open http://localhost:5173 🎉

## Step 4: Create Your Account

1. Click "Kayıt Ol" (Sign Up)
2. Enter your name, email, and password
3. Click "Kayıt Ol"
4. You're in!

## Step 5: Become Admin (Optional)

1. Go to Firebase Console → Firestore Database
2. Open the "users" collection
3. Click on your user document
4. Edit the "role" field
5. Change from "user" to "admin"
6. Save
7. Refresh the app
8. Click the "⚙️ Admin" button in the header

## What's Next?

✅ Add activities to track your carbon footprint
✅ View statistics and charts
✅ Read environmental facts
✅ Explore kids mode stories
✅ Invite others to use your app!

## Deploy to Production

When ready to go live:

```bash
# Build for production
npm run build

# Deploy to Firebase Hosting
npm install -g firebase-tools
firebase login
firebase init hosting
firebase deploy
```

Your app will be live at: https://your-project.web.app

## Need Help?

Check these files:
- `README.md` - Full documentation
- `FIREBASE_SETUP.md` - Detailed Firebase guide
- `DEPLOYMENT.md` - Deployment options
- `PROJECT_STRUCTURE.md` - Code explanation

## Troubleshooting

**App won't start:**
```bash
rm -rf node_modules
npm install
npm run dev
```

**Firebase errors:**
- Double-check your firebaseConfig
- Ensure services are enabled
- Verify security rules are published

**Turkish characters broken:**
- Your editor should save files as UTF-8
- Check index.html has charset="UTF-8"

---

🌍 Welcome to GaiaTrace! Start tracking your carbon footprint today.
