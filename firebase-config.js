import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCZZ7satoNdqOuX5NN-uZlr9v0qotEMnmg",
  authDomain: "credicash-e11fe.firebaseapp.com",
  projectId: "credicash-e11fe",
  storageBucket: "credicash-e11fe.firebasestorage.app",
  messagingSenderId: "751407380774",
  appId: "1:751407380774:web:da64a68f2f7481cc10a9e7"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
console.log("Firebase conectado");
