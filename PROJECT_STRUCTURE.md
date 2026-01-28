# 📂 Project Structure

Detailed explanation of the GaiaTrace file structure.

```
gaiatrace/
├── public/                          # Static assets served directly
├── src/                             # Source code
│   ├── components/                  # React components
│   │   ├── ActivityTracker.jsx      # Activity input form
│   │   ├── ActivityTracker.css      # Activity tracker styles
│   │   ├── AdminPanel.jsx           # Admin management interface
│   │   ├── AdminPanel.css           # Admin panel styles
│   │   ├── AuthScreen.jsx           # Login/signup interface
│   │   ├── AuthScreen.css           # Auth screen styles
│   │   ├── Dashboard.jsx            # Main app dashboard
│   │   ├── Dashboard.css            # Dashboard styles
│   │   ├── EnvironmentalFacts.jsx   # Educational facts display
│   │   ├── EnvironmentalFacts.css   # Facts section styles
│   │   ├── KidsModeSection.jsx      # Children's stories section
│   │   ├── KidsModeSection.css      # Kids mode styles
│   │   ├── LoadingScreen.jsx        # App loading state
│   │   ├── LoadingScreen.css        # Loading screen styles
│   │   ├── Statistics.jsx           # Charts and data visualization
│   │   └── Statistics.css           # Statistics styles
│   ├── config/                      # Configuration files
│   │   └── firebase.js              # Firebase initialization
│   ├── hooks/                       # Custom React hooks
│   │   └── useAuth.js               # Authentication state management
│   ├── utils/                       # Utility functions
│   │   ├── carbonCalculations.js    # Carbon footprint calculations
│   │   ├── environmentalFacts.js    # Facts data
│   │   └── kidsStories.js           # Children's stories data
│   ├── App.jsx                      # Root component
│   ├── App.css                      # Global styles
│   └── main.jsx                     # Application entry point
├── .gitignore                       # Git ignore rules
├── DEPLOYMENT.md                    # Deployment instructions
├── FIREBASE_SETUP.md                # Firebase setup guide
├── index.html                       # HTML template
├── package.json                     # Dependencies and scripts
├── README.md                        # Project documentation
└── vite.config.js                   # Vite configuration

```

## 📄 File Descriptions

### Root Files

#### `index.html`
- HTML entry point
- Loads fonts (Cinzel, Inter)
- Contains root div
- Minimal styling for initial load

#### `package.json`
- Project dependencies
- Build scripts
- Project metadata

#### `vite.config.js`
- Vite bundler configuration
- React plugin setup
- Build optimization settings

#### `.gitignore`
- Excludes node_modules
- Excludes build artifacts
- Excludes Firebase cache

---

### Source Files (`src/`)

#### `main.jsx`
Entry point that:
- Renders React app
- Wraps app in StrictMode
- Mounts to DOM

#### `App.jsx`
Root component that:
- Manages authentication state
- Routes between auth and dashboard
- Handles admin panel visibility
- Shows loading screen

#### `App.css`
Global styles including:
- CSS variables (colors, shadows, spacing)
- Base element styles
- Utility classes
- Animation keyframes
- Responsive breakpoints

---

### Components (`src/components/`)

#### `LoadingScreen.jsx` + `.css`
**Purpose:** Initial app loading state

**Features:**
- Animated Gaia logo
- Fade-in animation
- Loading message
- Premium design

**When shown:** During Firebase auth initialization

---

#### `AuthScreen.jsx` + `.css`
**Purpose:** User authentication (login/signup)

**Features:**
- Tab switching (login ↔ signup)
- Form validation
- Turkish error messages
- Glassmorphism design
- Animated transitions

**State:**
- Form data (name, email, password)
- Loading state
- Error messages

**Firebase Integration:**
- `createUserWithEmailAndPassword` for signup
- `signInWithEmailAndPassword` for login
- Creates user document in Firestore

---

#### `Dashboard.jsx` + `.css`
**Purpose:** Main user interface after login

**Features:**
- Header with logo and navigation
- Gaia message card
- Carbon statistics cards
- Tab navigation
- Activity list display

**Tabs:**
- Activity Tracker
- Statistics
- Environmental Facts
- Kids Mode

**State:**
- Active tab
- User activities
- Total carbon footprint
- Gaia personalized message

**Firebase Integration:**
- Loads user activities from Firestore
- Real-time carbon calculation
- Updates user document

---

#### `ActivityTracker.jsx` + `.css`
**Purpose:** Add new carbon footprint activities

**Features:**
- Activity type selection (transport, energy, food, waste)
- Dynamic category options
- Value input with units
- Optional description
- Real-time carbon preview
- Success feedback

**Activity Types:**
- **Transport:** car, bus, train, plane, bike, walk
- **Energy:** electricity, natural gas, heating
- **Food:** meat, vegetarian, vegan, local
- **Waste:** general, recycled, compost

**Firebase Integration:**
- Adds activity to Firestore
- Updates user's total carbon footprint

---

#### `Statistics.jsx` + `.css`
**Purpose:** Visualize carbon footprint data

**Features:**
- Category summary cards
- Bar chart (Recharts)
- Pie chart distribution
- Recent activities list
- Empty state handling

**Charts:**
- Bar chart: Carbon by category
- Pie chart: Percentage distribution

**Data Processing:**
- Groups activities by type
- Calculates totals per category
- Sorts by date

---

#### `EnvironmentalFacts.jsx` + `.css`
**Purpose:** Educational environmental information

**Features:**
- Category filtering
- Fact cards with icons
- Impact badges (high/medium/low)
- Glassmorphism design
- Smooth animations

**Categories:**
- All
- Forests
- Oceans
- Energy
- Food
- Transport
- Recycling

**Data Source:** `utils/environmentalFacts.js`

---

#### `KidsModeSection.jsx` + `.css`
**Purpose:** Children's educational stories

**Features:**
- Age group filtering
- Story cards with metadata
- Full-screen story modal
- Read time indicators
- Moral lessons

**Age Groups:**
- 4-7 years
- 4-8 years
- 5-9 years
- 6-10 years

**Story Components:**
- Title and subtitle
- Illustration emoji
- Full story text
- Moral/lesson
- Age and read time

**Data Source:** `utils/kidsStories.js`

---

#### `AdminPanel.jsx` + `.css`
**Purpose:** Admin-only management interface

**Features:**
- System statistics dashboard
- User management
- Activity moderation
- Role assignment (promote/demote admins)
- Activity deletion

**Access Control:**
- Only visible to users with `role: "admin"`
- Checks Firestore user document

**Admin Powers:**
- View all users
- View all activities
- Make users admin
- Remove admin privileges
- Delete any activity

**Firebase Integration:**
- Reads all users from `users` collection
- Reads all activities from `activities` collection
- Updates user roles
- Deletes activities

---

### Configuration (`src/config/`)

#### `firebase.js`
**Purpose:** Initialize Firebase services

**Exports:**
- `app` - Firebase app instance
- `auth` - Firebase Authentication
- `db` - Firestore Database

**Setup Required:**
Replace placeholder values with your Firebase project credentials

---

### Hooks (`src/hooks/`)

#### `useAuth.js`
**Purpose:** Manage authentication state

**Returns:**
- `user` - Firebase user object (or null)
- `userData` - User document from Firestore
- `isAdmin` - Boolean (checks role === 'admin')
- `loading` - Boolean (initial auth check)

**How it works:**
1. Listens to Firebase auth state
2. When user signs in, fetches Firestore user doc
3. Automatically syncs on auth changes
4. Returns loading while checking

---

### Utilities (`src/utils/`)

#### `carbonCalculations.js`
**Purpose:** Calculate carbon footprints

**Exports:**
- `EMISSION_FACTORS` - CO₂ factors for each activity
- `calculateCarbonFootprint()` - Calculate total from activities
- `getEmissionLevel()` - Categorize as low/medium/high
- `formatCarbonValue()` - Format kg or tons
- `getGaiaMessage()` - Personalized message based on emissions

**Emission Factors:**
Based on real environmental data, customizable

---

#### `environmentalFacts.js`
**Purpose:** Store educational facts

**Structure:**
```javascript
{
  id: string,
  title: string,
  fact: string,
  icon: emoji,
  category: string,
  impact: 'high' | 'medium' | 'low'
}
```

**Currently:** 12 facts covering various topics
**Extensible:** Easy to add more facts

---

#### `kidsStories.js`
**Purpose:** Store children's stories

**Structure:**
```javascript
{
  id: string,
  title: string,
  subtitle: string,
  content: string (multiline),
  moral: string,
  ageGroup: string,
  illustration: emoji,
  readTime: string
}
```

**Currently:** 4 stories
**Extensible:** Easy to add more stories

---

## 🎨 Design System

### Colors (CSS Variables)
- `--gaia-dark`: Dark green (#1a2f23)
- `--gaia-primary`: Primary green (#2D5F3F)
- `--gaia-secondary`: Secondary green (#4A7C59)
- `--gaia-accent`: Accent green (#7FA99B)
- `--gaia-light`: Light green (#B8D4C5)
- `--gaia-gold`: Gold accent (#D4AF37)

### Typography
- **Headings:** Cinzel (serif, elegant)
- **Body:** Inter (sans-serif, readable)

### Effects
- Glassmorphism: `backdrop-filter: blur(10px)`
- Smooth animations: Framer Motion
- Shadow system: sm, md, lg, xl
- Border radius: sm, md, lg, xl

---

## 🔄 Data Flow

### Authentication Flow
```
User Input → Firebase Auth → Success/Error
    ↓
Create/Fetch User Doc in Firestore
    ↓
Update useAuth Hook
    ↓
Render Dashboard
```

### Activity Creation Flow
```
ActivityTracker Input → Calculate Carbon → Create Firestore Doc
    ↓
Update Activities State
    ↓
Recalculate Total Carbon
    ↓
Update User Document
    ↓
Re-render Dashboard/Statistics
```

### Admin Flow
```
Dashboard (isAdmin check) → Show Admin Button
    ↓
Admin Panel → Load All Data
    ↓
Admin Actions → Update Firestore
    ↓
Reload Data
```

---

## 🔐 Security

### Firestore Rules
- Users can read their own data
- Users can create activities for themselves
- Users can update/delete their own activities
- Admins can access everything

### Authentication
- Email/password only
- No social auth (easily extensible)
- Password validation handled by Firebase

---

## 📱 Responsive Design

### Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: 480px - 767px
- Small mobile: < 480px

### Mobile-First Approach
- Base styles for mobile
- Media queries add complexity
- Touch-friendly tap targets
- Simplified navigation on mobile

---

## 🚀 Performance

### Optimizations
- Code splitting (Vite)
- Tree shaking
- Lazy loading (AnimatePresence)
- Firestore query optimization
- Minimal re-renders

### Bundle Size
- React + React DOM
- Framer Motion (animations)
- Recharts (charts)
- Firebase (auth + firestore)
Total: ~500KB gzipped

---

## 🧩 Extensibility

Easy to add:
- ✅ New activity types
- ✅ More environmental facts
- ✅ Additional stories
- ✅ New chart types
- ✅ Custom themes
- ✅ Multiple languages
- ✅ Social features
- ✅ Export/import data

---

Built with attention to detail and love for the planet! 🌍💚
