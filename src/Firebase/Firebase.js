// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDFTRAFQELN0Ilb1FPoy3-V3ksqVFAU3qY",
  authDomain: "fir-authentication-71a04.firebaseapp.com",
  projectId: "fir-authentication-71a04",
  storageBucket: "fir-authentication-71a04.firebasestorage.app",
  messagingSenderId: "810951898877",
  appId: "1:810951898877:web:6faea80acb9fc99b2d7094",
  measurementId: "G-MHCX7XTZ24",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
