# Firebase Setup Guide

## 1. Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Add Project"
3. Enter project name (e.g., "gaiatrace")
4. Disable Google Analytics (optional)
5. Click "Create Project"

## 2. Enable Authentication

1. In Firebase Console, go to **Authentication**
2. Click "Get Started"
3. Enable **Email/Password** provider
4. Click "Save"

## 3. Create Firestore Database

1. Go to **Firestore Database**
2. Click "Create Database"
3. Select **Start in production mode** (we'll add rules)
4. Choose your location (closest to your users)
5. Click "Enable"

## 4. Set Firestore Security Rules

In **Firestore Database > Rules**, paste this:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users collection - users can read all, write only their own
    match /users/{userId} {
      allow read: if request.auth != null;
      allow create: if request.auth != null;
      allow update, delete: if request.auth != null && 
        (request.auth.uid == userId || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
    
    // Activities collection
    match /activities/{activityId} {
      // Anyone authenticated can read
      allow read: if request.auth != null;
      // Anyone can create with their own userId
      allow create: if request.auth != null && request.resource.data.userId == request.auth.uid;
      // Can update/delete own activities or if admin
      allow update, delete: if request.auth != null && 
        (resource.data.userId == request.auth.uid || 
         get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == 'admin');
    }
  }
}
```

Click **Publish** to save.

## 5. Get Your Firebase Config

1. Click the **gear icon** ⚙️ next to "Project Overview"
2. Click **Project Settings**
3. Scroll down to "Your apps"
4. Click the **</>** Web icon
5. Register your app (name: "GaiaTrace")
6. Copy the `firebaseConfig` object

## 6. Add Config to Your App

Open `src/config/firebase.js` and replace with your config:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",                    // Your API Key
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
```

## 7. Create First Admin User

1. Sign up through the app
2. Go to Firebase Console > Firestore Database
3. Click on the `users` collection
4. Find your user document
5. Edit the document
6. Change `role` field from `"user"` to `"admin"`
7. Save

Now you can access the Admin Panel!

## 8. Optional: Set Up Firebase Hosting

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# Select your project
# Public directory: dist
# Single-page app: Yes
# Don't overwrite index.html
npm run build
firebase deploy
```

Your app will be live at: `https://your-project.web.app`

## Security Best Practices

✅ **DO:**
- Keep Firebase config in code (it's designed to be public)
- Use Firestore security rules for protection
- Never store sensitive API keys in Firebase config
- Regularly review Firestore rules

❌ **DON'T:**
- Disable Firestore security rules
- Share your Firebase service account key
- Store secrets in Firestore without encryption
- Allow public write access to Firestore

## Troubleshooting

**"Permission denied" errors:**
- Check Firestore security rules are published
- Verify user is authenticated
- Ensure userId matches in activities

**Authentication not working:**
- Verify Email/Password is enabled
- Check browser console for errors
- Ensure Firebase config is correct

**Can't access admin panel:**
- Verify your user has `role: "admin"` in Firestore
- Log out and log back in
- Check browser console for errors
