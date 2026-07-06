import { initializeApp } from "firebase/app";

import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyC6PjFhOAAiSpipOKYGO6ipVtKkgk4lHMA",
  authDomain: "madar-a20b6.firebaseapp.com",
  projectId: "madar-a20b6",
  storageBucket: "madar-a20b6.firebasestorage.app",
  messagingSenderId: "522290629058",
  appId: "1:522290629058:web:2ed8c3600a0429674d6e5b"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;