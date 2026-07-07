import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBgMtNB__bFawSjRT7X4WZ6mh4DfmBIPWM",
  authDomain: "saproe-app-test.firebaseapp.com",
  projectId: "saproe-app-test",
  storageBucket: "saproe-app-test.firebasestorage.app",
  messagingSenderId: "846404184727",
  appId: "1:846404184727:web:5dd1331506c500003297d2",
  measurementId: "G-C555W9QBDD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

export async function loginWithGoogle() {
  const result = await signInWithPopup(auth, googleProvider);
  const token = await result.user.getIdToken();
  
  const response = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/auth/firebase`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ id_token: token }),
    credentials: 'include',
  });
  
  if (!response.ok) {
    throw new Error('Failed to authenticate with backend');
  }
  
  return await response.json();
}

export async function logoutUser() {
  await signOut(auth);
  await fetch(`${import.meta.env.VITE_API_URL || ''}/api/auth/logout`, {
    method: 'POST',
    credentials: 'include',
  });
}

export { auth, googleProvider, signInWithPopup, signOut };
