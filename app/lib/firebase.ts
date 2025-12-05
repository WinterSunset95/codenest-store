// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBn4Kd-UzPh5xSbAUulvfij1unOTmfvU28",
  authDomain: "codenest-store.firebaseapp.com",
  projectId: "codenest-store",
  storageBucket: "codenest-store.firebasestorage.app",
  messagingSenderId: "188882221504",
  appId: "1:188882221504:web:26d254d7a5ebf82a84f025",
  measurementId: "G-RXN3FB9Q87"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
