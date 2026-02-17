import { initializeApp } from "firebase/app"
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendEmailVerification,
  type User,
  type UserCredential
} from "firebase/auth"

// const firebaseConfig = {
//   apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBQuT7--lKnk8-9G4117yHuKXf1UwJIMo0",
//   authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "wikkiai-fd4bd.firebaseapp.com",
//   projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "wikkiai-fd4bd",
//   storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "wikkiai-fd4bd.firebasestorage.app",
//   messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "940043749238",
//   appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:940043749238:web:b115327014a90d8f73dc57",
// }

const firebaseConfig = {
  apiKey: "AIzaSyBF-pnTh2dNwSOLh1_tYMSw4zK8_lzTbp8",
  authDomain: "wikkiai-3f363.firebaseapp.com",
  projectId: "wikkiai-3f363",
  storageBucket: "wikkiai-3f363.firebasestorage.app",
  messagingSenderId: "528168312990",
  appId: "1:528168312990:web:4a80cc32d940d4a3a21b8f"
};


const app = initializeApp(firebaseConfig)
export const auth = getAuth(app)
const googleProvider = new GoogleAuthProvider()

// Email/Password Registration
export const registerWithEmailPassword = async (email: string, password: string): Promise<UserCredential> => {
  return await createUserWithEmailAndPassword(auth, email, password)
}

// Email/Password Login
export const loginWithEmailPassword = async (email: string, password: string): Promise<UserCredential> => {
  return await signInWithEmailAndPassword(auth, email, password)
}

// Google Sign In
export const signInWithGoogle = async (): Promise<UserCredential> => {
  return await signInWithPopup(auth, googleProvider)
}

// Send Email Verification
export const sendVerificationEmail = async (user: User): Promise<void> => {
  return await sendEmailVerification(user)
}

// Get Firebase ID Token
export const getIdToken = async (user: User | null): Promise<string | null> => {
  if (!user) return null
  return await user.getIdToken()
}

export default app

