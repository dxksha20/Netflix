// ====================================================
// firebase.js — Firebase Auth (Email + Google OAuth)
// Paste your real config from Firebase Console.
// ====================================================

const firebaseConfig = {
  apiKey: "AIzaSyAED6_CkCHhJmy-OtrLH9qV0D2w-n6Z7TI",
  authDomain: "netflix-clone-demo-e2294.firebaseapp.com",
  databaseURL: "https://netflix-clone-demo-e2294-default-rtdb.firebaseio.com",
  projectId: "netflix-clone-demo-e2294",
  storageBucket: "netflix-clone-demo-e2294.firebasestorage.app",
  messagingSenderId: "716244656516",
  appId: "1:716244656516:web:365b2ca13979146e29fdd1",
  measurementId: "G-1L0BGGGEPC"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const auth = firebase.auth();
const googleProvider = new firebase.auth.GoogleAuthProvider();

function waitForAuth() {
  return new Promise((resolve) => {
    const unsub = auth.onAuthStateChanged((user) => {
      unsub();
      resolve(user);
    });
  });
}

window.NETFLIX_AUTH = { auth, googleProvider, waitForAuth };
