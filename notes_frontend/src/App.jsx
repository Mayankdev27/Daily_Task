import { useEffect } from "react";
import axios from "axios";
import { messaging, getToken, onMessage } from "./firebase"; // ✅ Import
import AddNote from "./components/AddNote";
import BulkAdd from "./components/BulkAdd";
import NotesList from "./components/NotesList";
import FileUpload from "./components/FIleUpload";
import ExcelGenerate from "./components/ExcelGenerate";
import PDFGenerate from "./components/PDFGenerate";
import "./App.css";

function App() {
  useEffect(() => {
    
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/firebase-messaging-sw.js')
        .then((registration) => {
          console.log('Service Worker registered:', registration);
        })
        .catch((error) => {
          console.error('Service Worker registration failed:', error);
        });
    }

    
    Notification.requestPermission().then(async (permission) => {
      if (permission === "granted") {
        try {
          const token = await getToken(messaging, { 
            vapidKey: "BDDUnYA62x7DRtfh73HZGMNAbMn-t_oIjGhzPe0fSg4Q6Tb4K4le34gg8-VvIvskpqUq1W-s2puwRERL24zaTJI"
          });
          console.log("FCM Token:", token);
          
          // Save token to backend
          await axios.post("http://localhost:3333/save-token", { token });
        } catch (error) {
          console.error("Error getting FCM token:", error);
        }
      } else {
        console.log("Notification permission denied");
      }
    });

    // Listen for foreground messages
    onMessage(messaging, (payload) => {
      console.log("Message received:", payload);

      if (payload.notification) {
        new Notification(payload.notification.title || "Notes App", {
          body: payload.notification.body,
          icon: "/icon.png" // Optional: add your app icon
        });
      }
    });
  }, []);

  return (
    <div className="app">
      <h1 className="app-title">📝 Notes App</h1>
      <div className="card"><AddNote /></div>
      <div className="card"><FileUpload /></div>
      <div className="card"><BulkAdd /></div>
      <div className="card"><ExcelGenerate /></div>
      <div className="card"><PDFGenerate /></div>
      <div className="card"><NotesList /></div>
    </div>
  );
}

export default App;