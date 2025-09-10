import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { getFirestore, serverTimestamp } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: "AIzaSyC4roUoKKMlEMk0PWbCB_iXTjxrWEd_17o",
    authDomain: "book-share-b.firebaseapp.com",
    databaseURL: "https://book-share-b.firebaseio.com",
    projectId: "book-share-b",
    storageBucket: "book-share-b.appspot.com",
    messagingSenderId: "821167499586",
    appId: "1:821167499586:web:be545ba5bdd2ea1f7e40db"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
const provider = new GoogleAuthProvider();

// Restrict to college domain (replace example.edu)
// provider.setCustomParameters({ hd: 'example.edu' });

export async function loginWithGoogleDomain() {
    const cred = await signInWithPopup(auth, provider);
    const domain = cred.user.email?.split('@')[1];
    return cred.user;
}

export const ts = serverTimestamp;