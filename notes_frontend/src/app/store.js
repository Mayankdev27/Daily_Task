import { configureStore } from "@reduxjs/toolkit";''
import notesReducer from '../features/notes/NotesSlice'

export const store = configureStore({
    reducer:{
        notes:notesReducer,
    },
})