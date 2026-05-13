// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB-4Mari98I0X029R-eF5juk2eofMMgYxk",
  authDomain: "dark-netw.firebaseapp.com",
  projectId: "dark-netw",
  storageBucket: "dark-netw.firebasestorage.app",
  messagingSenderId: "32646749924",
  appId: "1:32646749924:web:59986406ec57e3b0b896f1",
  measurementId: "G-QMLPQV17KP"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const db = getFirestore(app);
export const storage = getStorage(app);