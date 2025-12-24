import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchNotesapi, addNoteapi, bulkapi } from "./NotesApi";

/* ---------- THUNKS ---------- */

export const fetchNotes = createAsyncThunk(
  "notes/fetch",
  async () => {
    const res = await fetchNotesapi();
    return res.data;
  }
);

export const addNotes = createAsyncThunk(
  "notes/add",
  async (data) => {
    const res = await addNoteapi(data);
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

/* ---------- SLICE ---------- */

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
      });
  },
});

export default notesSlice.reducer;
