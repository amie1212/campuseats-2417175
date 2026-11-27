import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
<<<<<<< HEAD
import { getFirestore } from 'firebase/firestore'
=======
>>>>>>> cfe24ffb8404b13ecb3165d1b52dcbed57267b3c

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
<<<<<<< HEAD
export const db = getFirestore(app)
=======
>>>>>>> cfe24ffb8404b13ecb3165d1b52dcbed57267b3c
