import AddNote from "./components/AddNote";
import BulkAdd from "./components/BulkAdd";
import NotesList from "./components/NotesList";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1 className="app-title">📝 Notes App</h1>

      <div className="card">
        <AddNote />
      </div>

      <div className="card">
        <BulkAdd />
      </div>

      <div className="card">
        <NotesList />
      </div>
    </div>
  );
}

export default App;
