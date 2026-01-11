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
 const vapidKey = "BDDUnYA62x7DRtfh73HZGMNAbMn-t_oIjGhzPe0fSg4Q6Tb4K4le34gg8-VvIvskpqUq1W-s2puwRERL24zaTJI";

export { messaging, getToken, onMessage };





"BDDUnYA62x7DRtfh73HZGMNAbMn-t_oIjGhzPe0fSg4Q6Tb4K4le34gg8-VvIvskpqUq1W-s2puwRERL24zaTJI"