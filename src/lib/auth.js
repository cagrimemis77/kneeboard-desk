import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import { app } from "./firebase";

export const auth = getAuth(app);

// Giriş yap
export const signIn = (email, password) =>
  signInWithEmailAndPassword(auth, email, password);

// Yeni hesap oluştur
export const signUp = (email, password) =>
  createUserWithEmailAndPassword(auth, email, password);

// Çıkış yap
export const logOut = () => signOut(auth);

// Auth durumunu dinle
export const onAuthStateChange = (callback) => onAuthStateChanged(auth, callback);