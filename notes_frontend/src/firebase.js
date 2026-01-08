import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyDIO3TTq24qeolAAiLj3siIKdx9PjN6q28",
  authDomain: "fir-345be.firebaseapp.com",
  projectId: "fir-345be",
  storageBucket: "fir-345be.firebasestorage.app", // ✅ Fixed typo (removed Y)
  messagingSenderId: "97993242556",
  appId: "1:97993242556:web:5cbfde6110f1eabb12ddb9",
};

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

export { messaging, getToken, onMessage };