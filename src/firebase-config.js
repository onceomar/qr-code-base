import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDYOF-cPThJxyug14qb1rokJNbubFO3vAI",
  authDomain: "qr-code-scanner-7b751.firebaseapp.com",
  projectId: "qr-code-scanner-7b751",
  storageBucket: "qr-code-scanner-7b751.firebasestorage.app",
  messagingSenderId: "747473885943",
  appId: "1:747473885943:web:72d8d32cb4481cd2f611f2",
  measurementId: "G-00QCTPG4PW"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };