// Firebase configuration for NurQuran app

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAHf3g0txo7u7C_3vruZVesTwHpKeOBfDY",
    authDomain: "quran-5950a.firebaseapp.com",
    projectId: "quran-5950a",
    storageBucket: "quran-5950a.firebasestorage.app",
    messagingSenderId: "515231159561",
    appId: "1:515231159561:web:7bcacb1c0eeb2cf1b0efd8",
    measurementId: "G-JSZ520LR4L"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and Firestore
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
