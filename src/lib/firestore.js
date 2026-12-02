import { db } from "./firebase";
import {
  collection,
  addDoc,
  getDocs,
  query,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc,
  deleteDoc,
  where
} from "firebase/firestore";

const LOGS_COLLECTION = "flightLogs";

// Yeni uçuş kaydı ekle (userId ile)
export async function saveFlightLog(logData, userId) {
  return await addDoc(collection(db, LOGS_COLLECTION), {
    ...logData,
    userId,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}

// Bu kullanıcının kayıtlarını getir
export async function getFlightLogs(userId) {
  const q = query(
    collection(db, LOGS_COLLECTION),
    where("userId", "==", userId),
    orderBy("createdAt", "desc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data()
  }));
}

// Kaydı güncelle
export async function updateFlightLog(id, updatedData, userId) {
  return await updateDoc(doc(db, LOGS_COLLECTION, id), {
    ...updatedData,
    userId,
    updatedAt: serverTimestamp()
  });
}

// Kaydı sil
export async function deleteFlightLog(id, userId) {
  return await deleteDoc(doc(db, LOGS_COLLECTION, id));
}