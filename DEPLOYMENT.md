# 🚀 Deployment Guide

Complete guide for deploying GaiaTrace to production.

## Table of Contents
1. [Firebase Hosting](#firebase-hosting)
2. [GitHub Pages](#github-pages)
3. [Vercel](#vercel)
4. [Netlify](#netlify)
5. [Post-Deployment](#post-deployment)

---

## Firebase Hosting

**Recommended for this project** - Easiest integration since we're already using Firebase.

### Step 1: Install Firebase CLI
```bash
npm install -g firebase-tools
```

### Step 2: Login
```bash
firebase login
```

### Step 3: Initialize Hosting
```bash
firebase init hosting
```

Answer the prompts:
- Use existing project? **Yes**
- Select your Firebase project
- Public directory? **dist**
- Single-page app? **Yes**
- Set up automatic builds? **No**
- File dist/index.html already exists. Overwrite? **No**

### Step 4: Build and Deploy
```bash
npm run build
firebase deploy
```

Your app is now live at: `https://your-project.web.app`

### Optional: Custom Domain
1. In Firebase Console, go to **Hosting**
2. Click **Add custom domain**
3. Enter your domain name
4. Follow DNS configuration instructions
5. SSL is automatic!

---

## GitHub Pages

### Step 1: Update Vite Config

Edit `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  base: '/gaiatrace/', // Replace with your repo name
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
```

### Step 2: Install gh-pages
```bash
npm install --save-dev gh-pages
```

### Step 3: Add Scripts

Add to `package.json`:
```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  }
}
```

### Step 4: Deploy
```bash
npm run deploy
```

### Step 5: Configure GitHub
1. Go to your repository on GitHub
2. Click **Settings** → **Pages**
3. Source: **gh-pages branch**
4. Click **Save**

Your site: `https://yourusername.github.io/gaiatrace/`

---

## Vercel

### Option 1: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel
```

Follow the prompts to deploy.

### Option 2: GitHub Integration

1. Go to [vercel.com](https://vercel.com)
2. Click **Import Project**
3. Import your GitHub repository
4. Framework Preset: **Vite**
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click **Deploy**

Your site: `https://your-project.vercel.app`

---

## Netlify

### Option 1: Drag and Drop

1. Run `npm run build`
2. Go to [app.netlify.com](https://app.netlify.com)
3. Drag the `dist` folder to Netlify

### Option 2: Git Integration

1. Go to [app.netlify.com](https://app.netlify.com)
2. Click **New site from Git**
3. Connect your repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Click **Deploy site**

### Add _redirects File

Create `public/_redirects`:
```
/*    /index.html   200
```

This ensures proper routing for SPA.

Your site: `https://your-project.netlify.app`

---

## Post-Deployment Checklist

### Essential
- [ ] Update Firebase config with production credentials (if different)
- [ ] Test signup and login
- [ ] Test activity creation
- [ ] Test admin panel (if admin)
- [ ] Verify Firestore rules are active
- [ ] Test on mobile devices
- [ ] Test in different browsers (Chrome, Firefox, Safari)

### Security
- [ ] Verify Firestore security rules are published
- [ ] Ensure authentication is working
- [ ] Check that users can only see their own data
- [ ] Test admin permissions

### Performance
- [ ] Check Lighthouse score
- [ ] Verify images are optimized
- [ ] Test loading speed
- [ ] Check mobile performance

### SEO (Optional)
- [ ] Update meta tags in `index.html`
- [ ] Add favicon
- [ ] Create sitemap
- [ ] Add robots.txt
- [ ] Set up Google Analytics (optional)

### Custom Domain (Optional)
- [ ] Purchase domain
- [ ] Configure DNS
- [ ] Set up SSL (automatic with most providers)
- [ ] Test www and non-www versions

---

## Environment Variables

If you need different configs for dev/prod:

1. Create `.env.production`:
```env
VITE_FIREBASE_API_KEY=your_production_key
VITE_FIREBASE_PROJECT_ID=your_production_project
```

2. Update `firebase.js`:
```javascript
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "dev_key",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "dev_project",
  // ...
};
```

3. Set variables in your hosting platform

---

## Continuous Deployment

### GitHub Actions (for Firebase)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Firebase Hosting
on:
  push:
    branches:
      - main

jobs:
  build_and_deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '16'
      - run: npm ci
      - run: npm run build
      - uses: FirebaseExtended/action-hosting-deploy@v0
        with:
          repoToken: '${{ secrets.GITHUB_TOKEN }}'
          firebaseServiceAccount: '${{ secrets.FIREBASE_SERVICE_ACCOUNT }}'
          projectId: your-project-id
```

---

## Monitoring

### Firebase
- Go to Firebase Console → Analytics
- View real-time users
- Monitor errors in Crashlytics (if set up)

### Performance
- Use Lighthouse in Chrome DevTools
- Monitor Core Web Vitals
- Check Firebase Performance Monitoring

---

## Rollback

### Firebase Hosting
```bash
firebase hosting:rollback
```

### Vercel
- Go to Deployments
- Click on previous deployment
- Click "Promote to Production"

### Netlify
- Go to Deploys
- Click on previous deploy
- Click "Publish deploy"

---

## Troubleshooting

**Build fails:**
```bash
# Clear cache
rm -rf node_modules dist
npm install
npm run build
```

**404 errors on refresh:**
- Ensure SPA redirect rules are set
- Check `_redirects` file (Netlify)
- Verify Firebase hosting config

**Authentication issues:**
- Add your domain to Firebase authorized domains
- Firebase Console → Authentication → Settings → Authorized domains

**CORS errors:**
- Check Firebase config
- Verify API key is correct
- Check browser console for details

---

## Cost Estimates

All platforms offer free tiers sufficient for this app:

- **Firebase Hosting:** Free for up to 10GB/month
- **GitHub Pages:** Free (public repos)
- **Vercel:** Free for personal projects
- **Netlify:** Free for 100GB/month

Firebase Firestore free tier: 1GB storage, 50K reads/day, 20K writes/day

---

## Support

If you encounter issues:
1. Check the browser console
2. Verify Firebase configuration
3. Test locally first
4. Check platform-specific documentation

---

Built with 💚 for a greener planet!
