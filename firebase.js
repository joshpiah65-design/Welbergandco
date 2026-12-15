import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBsWOtkXQTjobSuAkuv7cfGvmwt5yKnX1E",
  authDomain: "welberg-and-co.firebaseapp.com",
  projectId: "welberg-and-co",
  storageBucket: "welberg-and-co.firebasestorage.app",
  messagingSenderId: "243536505300",
  appId: "1:243536505300:web:8a1967f34f9d5fb2190e41",
  measurementId: "G-P67NCF0W1P"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
