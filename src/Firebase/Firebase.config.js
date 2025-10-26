// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD6sU_0y3-Rknd6p5SgXdExFCqZJj0TN10",
  authDomain: "green-nest-plant-61602.firebaseapp.com",
  projectId: "green-nest-plant-61602",
  storageBucket: "green-nest-plant-61602.appspot.com", 
  messagingSenderId: "834442700225",
  appId: "1:834442700225:web:2a9988ac15ca97e3f73b40"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app