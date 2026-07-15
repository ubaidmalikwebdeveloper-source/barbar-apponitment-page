// ============================================================
// FIREBASE CONFIG — shared by index.html and admin.html
// ============================================================
// STEP 1: Go to https://console.firebase.google.com
// STEP 2: Create a new project (free "Spark" plan is enough)
// STEP 3: In the project, click the </> (web) icon to register a web app
// STEP 4: Copy the config object Firebase gives you and paste it below,
//         replacing everything inside firebaseConfig = { ... }
// STEP 5: In the left sidebar, go to Build → Firestore Database → Create Database
//         (start in "test mode" for now, we'll lock it down later)
// STEP 6: In the left sidebar, go to Build → Authentication → Get Started
//         → enable "Email/Password" sign-in method
//         → go to the "Users" tab → Add User → this becomes the salon owner's login
// ============================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBrCjhlKisIbZhs9aodSjN1ASDUGQ0MZrA",
  authDomain: "hair-saloon-41d88.firebaseapp.com",
  projectId: "hair-saloon-41d88",
  storageBucket: "hair-saloon-41d88.firebasestorage.app",
  messagingSenderId: "951906710496",
  appId: "1:951906710496:web:df77fa05a671a164227185"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);