import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addNotes } from "../features/notes/NotesSlice";

const AddNote = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const dispatch = useDispatch();

  const submit = (e) => {
    e.preventDefault();
    if (!title || !content) return;
    dispatch(addNotes({ title, content }));
    setTitle("");
    setContent("");
  };

  return (
    <>
      <h3>Add Note</h3>
      <form className="form" onSubmit={submit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Content"
          rows="3"
        />
        <button>Add Note</button>
      </form>
    </>
  );
};

export default AddNote;
