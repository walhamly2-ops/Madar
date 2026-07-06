import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";

export async function getResume(userId) {

  const docRef = doc(db, "users", userId);

  const snapshot = await getDoc(docRef);

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data().resume;

}