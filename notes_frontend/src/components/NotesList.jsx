import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchNotes } from "../features/notes/notesSlice";

export default function NotesList() {
  const dispatch = useDispatch();
  const { list, loading } = useSelector((state) => state.notes);

  useEffect(() => {
    dispatch(fetchNotes());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <h3>All Notes</h3>

      <ul className="notes-list">
        {list.map((n) => (
          <li key={n.id} className="note-item">
            <b>{n.title}</b>
            <p>{n.content}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
