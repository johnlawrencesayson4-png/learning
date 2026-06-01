import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSy...", // Kunin ito sa Project Settings
  authDomain: "johnecom-6ffdf.firebaseapp.com",
  projectId: "johnecom-6ffdf",
  storageBucket: "johnecom-6ffdf.firebasestorage.app",
  messagingSenderId: "931238504604", // Base sa project number mo
  appId: "1:931238504604:web:..." // Kunin ito sa Project Settings
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);