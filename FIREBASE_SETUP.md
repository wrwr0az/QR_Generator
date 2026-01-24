# Firebase Setup Guide

## 1. Install Firebase

```bash
npm install firebase
```

## 2. Firebase Configuration

### Step 1: Create a Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name and follow the setup wizard
4. Enable Google Analytics (optional)

### Step 2: Register Your Web App
1. In Firebase Console, click the web icon (`</>`)
2. Register your app with a nickname
3. Copy the Firebase configuration object

### Step 3: Enable Google Authentication
1. In Firebase Console, go to **Authentication** > **Sign-in method**
2. Click on **Google**
3. Enable it and set your support email
4. Save the changes

### Step 4: Create Environment Variables
Create a `.env` file in the root of your project:

```env
REACT_APP_FIREBASE_API_KEY=your-api-key-here
REACT_APP_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=your-project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
REACT_APP_FIREBASE_APP_ID=your-app-id
```

**Important:** Add `.env` to your `.gitignore` file to keep your credentials secure!

## 3. Firebase Config File

The config file is already created at `src/firebase/config.js`:

```javascript
import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
```

## 4. Using Firebase Auth in Components

### Sign In with Google
```javascript
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase/config';

const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    console.log('User signed in:', result.user);
  } catch (error) {
    console.error('Error signing in:', error);
  }
};
```

### Sign Out
```javascript
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';

const handleSignOut = async () => {
  try {
    await signOut(auth);
    console.log('User signed out');
  } catch (error) {
    console.error('Error signing out:', error);
  }
};
```

### Listen to Auth State Changes
```javascript
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase/config';
import { useEffect, useState } from 'react';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      {user ? <p>Welcome, {user.displayName}!</p> : <p>Please sign in</p>}
    </div>
  );
}
```

## 5. Available Auth Methods

### Google Sign In (Already Implemented)
```javascript
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../firebase/config';
```

### Email/Password Sign In
```javascript
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase/config';

// Sign up
const signUp = async (email, password) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    console.log('User created:', result.user);
  } catch (error) {
    console.error('Error signing up:', error);
  }
};

// Sign in
const signIn = async (email, password) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    console.log('User signed in:', result.user);
  } catch (error) {
    console.error('Error signing in:', error);
  }
};
```

## 6. User Object Properties

After authentication, you get a user object with:
- `user.uid` - Unique user ID
- `user.email` - User's email
- `user.displayName` - User's display name
- `user.photoURL` - User's profile photo URL
- `user.emailVerified` - Whether email is verified

## 7. Current Implementation

Your project already has:
- ✅ Firebase installed
- ✅ Firebase config file (`src/firebase/config.js`)
- ✅ Google authentication setup
- ✅ Protected routes
- ✅ Login page with Google sign-in
- ✅ Home page with user info and sign-out

## Next Steps

1. Create a `.env` file with your Firebase credentials
2. Make sure Google Authentication is enabled in Firebase Console
3. Run `npm start` to test the authentication
