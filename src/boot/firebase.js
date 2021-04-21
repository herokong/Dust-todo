// Firebase App (the core Firebase SDK) is always required and must be listed first
import * as firebase from "firebase/app";

// If you enabled Analytics in your project, add the Firebase SDK for Analytics
import "firebase/analytics";

// Add the Firebase products that you want to use
import "firebase/auth";
import "firebase/firestore";


var firebaseConfig = {
  apiKey: "AIzaSyDB0rleUDf28u8nZLm3Acf25sHgW8kGdfA",
  authDomain: "dust-todo-lab.firebaseapp.com",
  databaseURL: "https://dust-todo-lab.firebaseio.com",
  projectId: "dust-todo-lab",
  storageBucket: "dust-todo-lab.appspot.com",
  messagingSenderId: "106521656469",
  appId: "1:106521656469:web:62a7ea3278b14c5b76af9c"
};

// Initialize Firebase
let firebaseApp = firebase.initializeApp(firebaseConfig);
let firebaseAuth = firebaseApp.auth();
let db = firebaseApp.firestore();

// if (process.env.NODE_ENV === 'development') {
//   db.settings({
//     host: 'localhost:8082',
//     ssl: false
//   });
// }

export { firebaseAuth, db, firebase }