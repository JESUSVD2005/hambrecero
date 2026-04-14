// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCBavr_X7lLJH2QONHM4tO8_8h5zJgRYzk",
  authDomain: "hambrecero-73705.firebaseapp.com",
  projectId: "hambrecero-73705",
  storageBucket: "hambrecero-73705.firebasestorage.app",
  messagingSenderId: "476687136835",
  appId: "1:476687136835:web:0bbd0f4d2feabe4f63bcf6",
  measurementId: "G-C7C3X6QFT5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);