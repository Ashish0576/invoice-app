
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAbXa8uF-Ndj5SFLofw7roWJ9U0bssCF9s",
  authDomain: "invoice-app-461e3.firebaseapp.com",
  projectId: "invoice-app-461e3",
  storageBucket: "invoice-app-461e3.firebasestorage.app",
  messagingSenderId: "883727626695",
  appId: "1:883727626695:web:33053abdf2f1fb92b329e2",
  measurementId: "G-5Y3P3EPDFX"
};

 export const app = initializeApp(firebaseConfig);
 export const auth=getAuth();
 export const db=getFirestore(app);