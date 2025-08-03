// firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; 

const firebaseConfig = {
  apiKey: "AIzaSyDONuYo9g4jfFAJ5kWJho3fdCD_KGTdA80",
  authDomain: "intellectcoin.firebaseapp.com",
  projectId: "intellectcoin",
  storageBucket: "intellectcoin.appspot.com",
  messagingSenderId: "426551575152",
  appId: "1:426551575152:web:e46fe1b41f4b5d43442ab5",
  measurementId: "G-WCJCSPTQ0N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);

export { db }; 
