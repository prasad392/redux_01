import { createSlice } from "@reduxjs/toolkit";
import type { UserState } from "../../types/types";
import { fetchusers } from "../thunks/user.thunk";

interface user{
    data: UserState[];
    loading: boolean;
    error: string | null;
}
const initialState: user={
    data:[],
    loading: false,
    error: null,
}

const userSlice = createSlice({
    name:'userSlice',
    initialState,
    reducers:{
        clearUsers:(state)=>{
            state.data = [];
            state.error=null;
        },
    },
    extraReducers:(builder)=>{
        builder
            .addCase(fetchusers.pending,(state)=>{
                state.loading=true;
                state.error=null;
            })
            .addCase(fetchusers.fulfilled,(state,action)=>{
                state.loading=false;
                state.data = action.payload
            })
            .addCase(fetchusers.rejected,(state,action)=>{
                state.loading=false;
                state.error = action.payload || 'error occured'
            })
    }
})

export const {clearUsers} = userSlice.actions;
export default userSlice.reducer;