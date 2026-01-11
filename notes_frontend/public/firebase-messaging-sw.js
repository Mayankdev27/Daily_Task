importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyDIO3TTq24qeolAAiLj3siIKdx9PjN6q28",
  authDomain: "fir-345be.firebaseapp.com",
  projectId: "fir-345be",
  storageBucket: "fir-345be.firebasestorage.app",
  messagingSenderId: "97993242556",
  appId: "1:97993242556:web:5cbfde6110f1eabb12ddb9",
});

const messaging = firebase.messaging();

// ✅ Sirf background mein hi notification dikhaao
messaging.onBackgroundMessage((payload) => {
  console.log('[SW] Background Message received:', payload);
  
  const notificationTitle = payload.notification?.title || 'Notes App';
  const notificationOptions = {
    body: payload.notification?.body || 'New notification',
    icon: '/icon.png',
    badge: '/icon.png',
    tag: 'note-notification', // ✅ Same notification replace karega
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});