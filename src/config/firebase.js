import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAVQiwFhtnAkC9r-4gzImdEGxWezmYsCjo",
  authDomain: "tourvism-e0d8d.firebaseapp.com",
  projectId: "tourvism-e0d8d",
  storageBucket: "tourvism-e0d8d.firebasestorage.app",
  messagingSenderId: "435746882578",
  appId: "1:435746882578:web:72263f285267ce340ac4cb",
  measurementId: "G-K1DRW6Q7WN"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;