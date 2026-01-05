import type { RootState } from "../store"

export const selectedBooks = (state:RootState)=>state.mybooks.books;
