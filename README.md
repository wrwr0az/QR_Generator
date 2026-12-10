# QR Code Generator

**Live site: [qr.muflehi.com](https://qr.muflehi.com)**

Create QR codes for links, text, Wi-Fi details or contact info, style them, and download print-ready PNGs. Sign in with Google and every code you save is kept in your history.

## Features

- **Live preview** – the QR code updates as you type
- **Styling** – color presets, custom code and background colors, and four error-correction levels
- **Scan checks** – warns when your colors are too close together to scan reliably, and when the text is too long to fit in one code
- **PNG download** – any size from 128 to 1024 px, with the white margin scanners need
- **History** – search past codes, copy their text, or reopen one in the editor to restyle it
- **3D landing page** – an interactive three.js QR code that builds itself from blocks and reacts to your cursor or finger
- **Works on any screen** – tested from 320 px phones up to large desktops
- **Accessible** – keyboard focus styles, screen-reader labels, and less motion when your system asks for it

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 18, React Router 7, Tailwind CSS 3 |
| QR codes | react-qr-code, qr.js |
| 3D | three.js (loaded only on the landing page) |
| Backend | Firebase Authentication (Google sign-in), Cloud Firestore |
| Hosting | Firebase Hosting, with the custom domain qr.muflehi.com |

## Run it locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/), then:
   - Turn on **Authentication → Google** as a sign-in provider
   - Create a **Cloud Firestore** database
   - Add a web app and copy its config

3. Create a `.env` file in the project root:
   ```
   REACT_APP_FIREBASE_API_KEY=your_api_key
   REACT_APP_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
   REACT_APP_FIREBASE_PROJECT_ID=your_project_id
   REACT_APP_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   REACT_APP_FIREBASE_APP_ID=your_app_id
   ```

4. Start the dev server at http://localhost:3000:
   ```bash
   npm start
   ```

More detail is in [FIREBASE_SETUP.md](FIREBASE_SETUP.md) and [FIRESTORE_SETUP.md](FIRESTORE_SETUP.md).

## Deploy

```bash
npm run build
firebase deploy
```

`firebase deploy` publishes the site to Firebase Hosting and updates the Firestore rules and indexes. To publish only the website, use `firebase deploy --only hosting`.

### Using a custom domain

1. In **Hosting → Add custom domain**, add your domain and create the DNS records Firebase gives you. The HTTPS certificate can take a few hours to be issued.
2. In **Authentication → Settings → Authorized domains**, add the same domain. Without this, Google sign-in fails on that domain with `auth/unauthorized-domain`.

## Project structure

```
src/
  components/   Header, footer, 3D scene, viewfinder frame, loading states
  pages/        Login (landing), Home (generator), History, Privacy, Terms
  services/     Firestore reads and writes for saved codes
  firebase/     Firebase app, auth and Firestore setup
```

## Author

Made by [Abdulaziz Almuflehi](https://github.com/wrwr0az).
