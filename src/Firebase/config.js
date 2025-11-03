// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDB8wZEGZKW9S6_k2iyAtcKQXzOaB1sD8o",
  authDomain: "test-6df76.firebaseapp.com",
  projectId: "test-6df76",
  storageBucket: "test-6df76.firebasestorage.app",
  messagingSenderId: "840712624703",
  appId: "1:840712624703:web:6f58d796762dd4bf16b68a",
  measurementId: "G-N63JG6JP9N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app)