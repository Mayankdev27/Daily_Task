import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchNotesapi, addNoteapi, bulkapi } from "./NotesApi";
import axios from "axios";



export const fetchNotes = createAsyncThunk(
  "notes/fetch",
  async () => {
    const res = await fetchNotesapi();
    return res.data;
  }
  
);

export const addNotes = createAsyncThunk(
  "notes/add",
  async (data, { getState }) => {
    const res = await addNoteapi(data);
    
    // Check milestone on frontend too
    const currentTotal = getState().notes.list.length + 1;
    const milestones = [1, 5, 10, 25, 50, 100];
    
    if (milestones.includes(currentTotal)) {
      // Show browser notification
      if (Notification.permission === "granted") {
        new Notification("🎉 Milestone Reached!", {
          body: `You've created ${currentTotal} notes!`,
          icon: "/icon.png"
        });
      }
    }
    
    return res.data.note;
  }
);
export const bulkAddNotes = createAsyncThunk(
  "notes/bulk",
  async (data) => {
    await bulkapi(data);
    return data;
  }
);

export const deleteNote = createAsyncThunk(
  "Notes/delete",
  async(id)=>{
   await axios.delete(`http://localhost:3333/notes/${id}`)
    return id;
  
  }
)

export const deleteAllNotes = createAsyncThunk(
  "notes/deleteAll",
  async () => {
    await axios.delete("http://localhost:3333/notes");
    return true;
  }
);



const notesSlice = createSlice({
  name: "notes",
  initialState: {
    list: [],
    loading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchNotes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNotes.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(addNotes.fulfilled, (state, action) => {
        state.list.push(action.payload);
      })
      .addCase(bulkAddNotes.fulfilled, (state, action) => {
        state.list.push(...action.payload);
      }).addCase(deleteNote.fulfilled,(state,action)=>{
        state.list = state.list.filter(
          (note)=>note.id!==action.payload
        )
      }).addCase(deleteAllNotes.fulfilled, (state) => {
        state.list = [];
      });
      
  },
});

export default notesSlice.reducer;
