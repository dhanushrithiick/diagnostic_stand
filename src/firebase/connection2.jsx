import { initializeApp } from "firebase/app";
import { getDatabase, ref, onValue } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDIByhPuJdPaZNxK5Yygifh7K-qaQ2hn1M",
  authDomain: "diagnostic-stand.firebaseapp.com",
  databaseURL: "https://diagnostic-stand-default-rtdb.firebaseio.com",
  projectId: "diagnostic-stand",
  storageBucket: "diagnostic-stand.firebasestorage.app",
  messagingSenderId: "272747125205",
  appId: "1:272747125205:web:beda0653184f7dc2aa455c",
  measurementId: "G-6EB5P74P0W"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

export { database, ref, onValue };