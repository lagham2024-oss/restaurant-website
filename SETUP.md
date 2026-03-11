# 🍔 Buffalo Burger Website — Complete Setup Guide

## Prerequisites
- A Google account (free)
- Node.js installed (https://nodejs.org)
- A code editor (VS Code recommended)

---

## STEP 1 — Create a Firebase Project

1. Go to **https://console.firebase.google.com**
2. Click **"Add project"**
3. Name it: `buffalo-burger` (or any name you like)
4. Disable Google Analytics (optional) → Click **Create Project**
5. Wait for it to initialize, then click **Continue**

---

## STEP 2 — Enable Firebase Services

### 2A — Firestore Database
1. In Firebase Console, click **"Firestore Database"** in the left menu
2. Click **"Create database"**
3. Choose **"Start in test mode"** (we'll apply proper rules later)
4. Select a region close to your users → Click **Enable**

### 2B — Firebase Authentication
1. Click **"Authentication"** in the left menu
2. Click **"Get started"**
3. Under **Sign-in method**, enable:
   - ✅ **Email/Password**
   - ✅ **Google** (click it, toggle Enable, add your support email)
4. Click **Save**

### 2C — Firebase Storage
1. Click **"Storage"** in the left menu
2. Click **"Get started"**
3. Choose **"Start in test mode"** → Click **Next**
4. Select a region → Click **Done**

### 2D — Firebase Hosting
1. Click **"Hosting"** in the left menu
2. Click **"Get started"**
3. Follow the on-screen steps (you'll deploy in Step 5)

---

## STEP 3 — Get Your Firebase Config

1. In Firebase Console, click the **gear icon ⚙️** → **Project settings**
2. Scroll down to **"Your apps"**
3. Click the **Web icon (</>)**
4. Register app name: `buffalo-burger-web`
5. Check **"Also set up Firebase Hosting"**
6. Click **Register app**
7. Copy the `firebaseConfig` object — it looks like:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123def456"
};
```

---

## STEP 4 — Update the Config File

Open **`/js/firebase-config.js`** and replace the placeholder values:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_ACTUAL_API_KEY",           // ← paste here
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

Save the file.

---

## STEP 5 — Deploy Security Rules

### Install Firebase CLI
```bash
npm install -g firebase-tools
```

### Login
```bash
firebase login
```

### Initialize (in your project folder)
```bash
cd buffalo-burger
firebase init
```

When prompted:
- Select: **Hosting**, **Firestore**, **Storage** (use spacebar to select)
- Choose your existing project
- Public directory: `.` (just a dot)
- Single-page app: **No**
- Don't overwrite existing files when asked

### Deploy Rules + Hosting
```bash
firebase deploy
```

Your site will be live at: `https://YOUR-PROJECT-ID.web.app`

---

## STEP 6 — Create Your Admin Account

1. Open your deployed site (or use `firebase serve` for local testing)
2. Go to `/pages/login.html`
3. Register a new account with your email
4. Go to `/pages/seed.html`
5. Click **"👑 Make Me Admin"** — this sets your role to admin in Firestore
6. Refresh the page and go to `/pages/admin.html`

---

## STEP 7 — Seed Demo Data (Optional)

1. Go to `/pages/seed.html` (while logged in as admin)
2. Click **"🚀 Seed All Demo Data"**
3. This adds: 20 meals, 6 branches, 4 offers

---

## STEP 8 — Apply Production Security Rules

After testing, deploy the included rules to secure your database:

```bash
firebase deploy --only firestore:rules,storage
```

The rules in `firestore.rules` allow:
- ✅ Anyone to read meals, branches, offers
- ✅ Anyone to create orders (including guests)
- ✅ Users to read only their own orders
- ✅ Admin to read and write everything

---

## STEP 9 — Test Your Website

Open your browser and test these pages:

| Page | URL |
|------|-----|
| Home | `/index.html` |
| Menu | `/pages/menu.html` |
| Cart | `/pages/cart.html` |
| Checkout | `/pages/checkout.html` |
| Track Order | `/pages/track.html` |
| Branches | `/pages/branches.html` |
| Login | `/pages/login.html` |
| Profile | `/pages/profile.html` |
| Admin | `/pages/admin.html` |
| Seed Data | `/pages/seed.html` |

---

## LOCAL DEVELOPMENT

To test locally without deploying:

```bash
# Install Firebase CLI if not done
npm install -g firebase-tools

# Serve locally
firebase serve

# Site runs at http://localhost:5000
```

> ⚠️ You must use `firebase serve` (not just opening the HTML files) because Firebase SDK requires a proper server context for auth to work correctly.

---

## FOLDER STRUCTURE

```
buffalo-burger/
├── index.html              ← Home page
├── firebase.json           ← Firebase hosting config
├── firestore.rules         ← Firestore security rules
├── storage.rules           ← Storage security rules
├── css/
│   └── main.css            ← All styles
├── js/
│   ├── firebase-config.js  ← 🔧 EDIT THIS with your config
│   ├── i18n.js             ← Translation system
│   ├── app.js              ← Shared utilities
│   └── components.js       ← Navbar & Footer
├── lang/
│   ├── en.json             ← English
│   ├── ar.json             ← Arabic
│   ├── fr.json             ← French
│   ├── es.json             ← Spanish
│   └── de.json             ← German
└── pages/
    ├── menu.html           ← Full menu with filters
    ├── cart.html           ← Shopping cart
    ├── checkout.html       ← Checkout + order placement
    ├── track.html          ← Real-time order tracking
    ├── branches.html       ← All branches + maps
    ├── login.html          ← Login + Register
    ├── profile.html        ← User profile + history
    ├── admin.html          ← Admin dashboard
    └── seed.html           ← Demo data seeder
```

---

## MAKING SOMEONE ADMIN (Alternative Method)

You can also do it directly in Firestore Console:

1. Go to Firebase Console → Firestore
2. Click `users` collection
3. Find your user document
4. Click the document → Edit
5. Add field: `role` = `"admin"` (string)
6. Save

---

## TROUBLESHOOTING

**"Permission denied" errors**
→ Make sure you're logged in and your Firestore rules are deployed

**Images not uploading**
→ Check Firebase Storage rules are deployed; make sure Storage is enabled

**Google Sign-In not working**
→ Add your domain to Firebase Auth → Authorized domains

**Orders not appearing in admin**
→ Confirm your user has `role: "admin"` in Firestore users collection

**Language not switching**
→ Make sure all `/lang/*.json` files are present and valid JSON

---

## COST — 100% FREE

Firebase Free Tier (Spark Plan) includes:
- Firestore: 1GB storage, 50K reads/day, 20K writes/day
- Authentication: Unlimited users
- Hosting: 10GB storage, 360MB/day transfer
- Storage: 5GB storage, 1GB/day download

This is more than enough for a small to medium restaurant website.

---

## SUPPORT

For help with Firebase setup, visit:
- https://firebase.google.com/docs
- https://console.firebase.google.com

---

*Buffalo Burger Website — Built with HTML, CSS, JavaScript & Firebase*
