import { useState } from "react";
import { useDispatch } from "react-redux";
import { bulkAddNotes } from "../features/notes/notesSlice";

export default function BulkAdd() {
  const dispatch = useDispatch();
  const [bulkText, setBulkText] = useState("");
  const [error, setError] = useState("");

  const bulkInsert = () => {
    try {
      const parsed = JSON.parse(bulkText);

      if (!Array.isArray(parsed)) {
        setError("Input must be an array of objects");
        return;
      }

      dispatch(bulkAddNotes(parsed));
      setBulkText("");
      setError("");
    } catch {
      setError("Invalid JSON format");
    }
  };

  return (
    <>
      <h3>Bulk Insert</h3>

      <textarea
        className="bulk-textarea"
        rows="6"
        placeholder={`[
  { "title": "Note 1", "content": "Hello" },
  { "title": "Note 2", "content": "World" }
]`}
        value={bulkText}
        onChange={(e) => setBulkText(e.target.value)}
      />

      {error && <p className="error">{error}</p>}

      <button onClick={bulkInsert}>Insert Bulk</button>
    </>
  );
}
