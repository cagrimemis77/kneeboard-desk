import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Firebase konsolundan kopyaladığın bilgileri buraya yapıştır
const firebaseConfig = {
  apiKey: "AIzaSyD1JDxPbDDR78YLXtrtXpVtsFjd-oSSFUQ",
  authDomain: "dijital-kneeboard.firebaseapp.com",
  projectId: "dijital-kneeboard",
  storageBucket: "dijital-kneeboard.firebasestorage.app",
  messagingSenderId: "795598359565",
  appId: "1:795598359565:web:c2075e3b227b1014539944"
};

const app = initializeApp(firebaseConfig);
export { app };
export const db = getFirestore(app);