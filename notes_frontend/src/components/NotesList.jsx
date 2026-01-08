import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteAllNotes,
  deleteNote,
  fetchNotes,
} from "../features/notes/notesSlice";

export default function NotesList() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.notes);

  useEffect(() => {
    dispatch(fetchNotes());
  }, [dispatch]);

  const handleDeleteAll = () => {
    if (!list.length) return;

    if (confirm("Are you sure you want to delete ALL notes?")) {
      dispatch(deleteAllNotes());
    }
  };

  const handleDelete = (id) => {
    if (confirm("Are you sure you want to delete this note?")) {
      dispatch(deleteNote(id));
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <h3>All Notes</h3>

      <button
        onClick={handleDeleteAll}
        disabled={!list.length}
        style={{
          background: list.length ? "red" : "#ccc",
          color: "#fff",
          cursor: list.length ? "pointer" : "not-allowed",
          marginBottom: "10px",
        }}
      >
        Delete All
      </button>

      <ul className="notes-list">
        {list.map((n) => (
          <li key={n.id} className="note-item">
            <b>{n.title}</b>
            <p>{n.content}</p>
            <button onClick={() => handleDelete(n.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}
