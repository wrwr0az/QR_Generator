# QR Code Generator

A React application for generating QR codes with Firebase Authentication (Google Sign-in).

## Features

- 🔐 Google Authentication using Firebase
- 📱 QR Code generation using react-qr-code
- 🎨 Modern UI with Tailwind CSS
- 📥 Download QR codes as PNG images

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure Firebase:**
   - Create a Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Google Authentication in the Firebase Console
   - Copy your Firebase configuration
   - Create a `.env` file in the root directory and add your Firebase config:
     ```
     REACT_APP_FIREBASE_API_KEY=your_api_key_here
     REACT_APP_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
     REACT_APP_FIREBASE_PROJECT_ID=your_project_id
     REACT_APP_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
     REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
     REACT_APP_FIREBASE_APP_ID=your_app_id
     ```

3. **Run the application:**
   ```bash
   npm start
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

## Usage

1. Sign in with your Google account
2. Enter any text or URL in the input field
3. Click "Generate QR Code" to create the QR code
4. Download the QR code as a PNG image
5. Scan the QR code with any QR code scanner

## Technologies Used

- React 18.3.0
- Firebase 11.1.0 (Authentication)
- Tailwind CSS 3.4.17
- react-qr-code 2.0.18
