import axios from 'axios'
const api = axios.create({
    baseURL:"http://localhost:3333",
    headers:{
        "Content-Type":"application/json"
    }
})

export const fetchNotesapi = ()=>api.get('/notes');
export const addNoteapi = (data)=>api.post('/notes',data)
export const bulkapi =(data)=>api.post('notes/bulk',data)