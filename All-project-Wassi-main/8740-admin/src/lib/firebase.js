import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
export const firebaseConfig = {
  apiKey: 'AIzaSyAK1W1zWnPcmV-SZLzeJO76EJQlAzghL38',
  authDomain: 'all-project-19-18994.firebaseapp.com',
  projectId: 'all-project-19-18994',
  storageBucket: 'all-project-19-18994.firebasestorage.app',
  messagingSenderId: '643273021750',
  appId: '1:643273021750:web:88768efd6628cf97dbfb97'
};
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
