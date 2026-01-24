# Firestore Setup Guide

## 1. Enable Firestore in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click on **Firestore Database** in the left sidebar
4. Click **Create database**
5. Choose **Start in test mode** (we'll update the rules)
6. Select a location for your database
7. Click **Enable**

## 2. Deploy Firestore Security Rules

### Option 1: Using Firebase CLI (Recommended)

1. Install Firebase CLI if you haven't:
   ```bash
   npm install -g firebase-tools
   ```

2. Login to Firebase:
   ```bash
   firebase login
   ```

3. Initialize Firebase in your project (if not already done):
   ```bash
   firebase init firestore
   ```
   - Select your Firebase project
   - Use the existing `firestore.rules` file

4. Deploy the rules:
   ```bash
   firebase deploy --only firestore:rules
   ```

### Option 2: Using Firebase Console (Manual)

1. Go to Firebase Console > Firestore Database > Rules
2. Copy the contents of `firestore.rules` file
3. Paste it into the rules editor
4. Click **Publish**

## 3. Security Rules Explanation

The rules in `firestore.rules` ensure:

- **Read**: Users can only read their own records (where `userId` matches their `auth.uid`)
- **Create**: Users can only create records with their own `userId`
- **Update**: Users can only update their own records
- **Delete**: Users can only delete their own records

This ensures complete data isolation between users.

## 4. Collection Structure

The `qrRecords` collection stores documents with this structure:

```javascript
{
  userId: "user-uid-here",           // The authenticated user's ID
  text: "text or URL for QR code",     // The content used to generate QR
  timestamp: Timestamp,                // Firestore server timestamp
  createdAt: "2024-01-23T12:00:00Z"  // ISO string for easier display
}
```

## 5. Testing the Rules

After deploying, test that:
- ✅ Users can create their own records
- ✅ Users can read their own records
- ✅ Users cannot read other users' records
- ✅ Users cannot create records with other users' IDs

## 6. Index Requirements

If you get an error about missing indexes, Firebase will provide a link to create them automatically. Click the link and create the required indexes.

The query in `firestoreService.js` uses:
- Collection: `qrRecords`
- Where: `userId == [user's uid]`
- OrderBy: `timestamp desc`

Firebase will automatically create this index when you first run the query.
