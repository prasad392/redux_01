import { configureStore } from "@reduxjs/toolkit";
import bookReducer from './slices/book.slice';
import userReducer from './slices/user.slice';

const store = configureStore({
    reducer:{
        mybooks: bookReducer,
        usersData: userReducer,
    }
})

export type RootState = ReturnType< typeof store.getState >;
export type AppDispatch = typeof store.dispatch;
export default store;
