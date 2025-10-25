import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAwqFolhKG2N4TRvfJ12bV4wSRNiVmsDqU",
  authDomain: "gem-vault-6e947.firebaseapp.com",
  projectId: "gem-vault-6e947",
  storageBucket: "gem-vault-6e947.firebasestorage.app",
  messagingSenderId: "57415889923",
  appId: "1:57415889923:web:c6f1c25c634fca18bf0a36"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
console.log('Firebase initialized:', app.name);

// Initialize Firestore
const db = getFirestore(app);
console.log('Firestore initialized');

export { db };
export default app;
