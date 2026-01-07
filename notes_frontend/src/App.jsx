import AddNote from "./components/AddNote";
import BulkAdd from "./components/BulkAdd";
import NotesList from "./components/NotesList";
import "./App.css";
import FileUpload from "./components/FIleUpload";
import ExcelGenerate from "./components/ExcelGenerate";
import PDFGenerate from "./components/PDFGenerate";

function App() {
  return (
    <div className="app">
      <h1 className="app-title">📝 Notes App</h1>

      <div className="card">
        <AddNote />
      </div>
       
        <div className="card">
        <FileUpload/>
      </div>

      <div className="card">
        <BulkAdd />
      </div>

      <div className="card">
        <ExcelGenerate/>
      </div>
      
      <div className="card">
        <PDFGenerate/>
      </div>
      
       
      <div className="card">
        <NotesList />
      </div>
    </div>
  );
}

export default App;
