// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDOauvFCti8s8XT4xufb0aHbV9SSRf-ppo",
  authDomain: "bloodbank-b40e6.firebaseapp.com",
  projectId: "bloodbank-b40e6",
  storageBucket: "bloodbank-b40e6.firebasestorage.app",
  messagingSenderId: "373500294124",
  appId: "1:373500294124:web:31ba7e638bf691a6d5c6c9",
  measurementId: "G-68BVCL82DL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);