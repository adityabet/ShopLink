import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'
import { getStorage } from 'firebase/storage'

const firebaseConfig = {
  apiKey: "AIzaSyDemo-ShopLink-Replace-With-Real-Key",
  authDomain: "shoplink-1bb77.firebaseapp.com",
  projectId: "shoplink-1bb77",
  storageBucket: "shoplink-1bb77.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:demo"
}

const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)
export const storage = getStorage(app)
export default app
