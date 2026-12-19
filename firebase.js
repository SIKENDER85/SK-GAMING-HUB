// Firebase web configuration for SK GAMING HUB.
// Never put a Firebase service-account private key in this file.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth, GoogleAuthProvider, signInWithPopup,
  signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signOut, onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCino0dguX6mAzIe131e0Jv2ZnPGvJ-8ko",
  authDomain: "sk-gaming-hub-b8917.firebaseapp.com",
  projectId: "sk-gaming-hub-b8917",
  storageBucket: "sk-gaming-hub-b8917.firebasestorage.app",
  messagingSenderId: "63674824033",
  appId: "1:63674824033:web:b04288fa7d4c4da254c120",
  measurementId: "G-DXCJNPEBD3"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

export {
  app, auth, googleProvider, signInWithPopup,
  signInWithEmailAndPassword, createUserWithEmailAndPassword,
  signOut, onAuthStateChanged
};
