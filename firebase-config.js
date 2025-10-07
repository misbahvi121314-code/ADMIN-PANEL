// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBFL_z0ppwoKUL0QbHNf9NCqEnE4MtkN4Y",
  authDomain: "demon-3af71.firebaseapp.com",
  databaseURL: "https://demon-3af71-default-rtdb.firebaseio.com",
  projectId: "demon-3af71",
  storageBucket: "demon-3af71.firebasestorage.app",
  messagingSenderId: "941131621577",
  appId: "1:941131621577:web:b2e8cbeeff538cfaa69918",
  measurementId: "G-05VJJ8J4J6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };