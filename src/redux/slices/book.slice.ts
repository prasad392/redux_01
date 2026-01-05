import { createSlice } from "@reduxjs/toolkit";

interface bookState{
    books: string[];
    loading: boolean;
}
const initialState:bookState = {
    books:['B1','B2'],
    loading: false,
}
const bookSlice = createSlice({
    name:'Bookslice',
    initialState,
    reducers:{
        addBook:(state,action)=>{
            console.log(action.payload,'added')
            state.books.push(action.payload);
            state.loading=true;
        },
        getAllBooks:(state,action)=>{
            state.books = action.payload
            console.log(action.payload)
        },
        resetBooks:()=>initialState,
    }
})

export const {addBook,getAllBooks,resetBooks} = bookSlice.actions;
export default bookSlice.reducer;
