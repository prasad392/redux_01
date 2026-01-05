import { createAsyncThunk } from "@reduxjs/toolkit";
import type { UserState } from "../../types/types";
import { getUsers } from "../../services/users/user.service";

export const fetchusers = createAsyncThunk<UserState[],void,{rejectValue:string}>(
    'users/fetchusers',
    async (_,{rejectWithValue})=>{
        try{
            const users = await getUsers();
            return users;
        }
        catch(err:any){
            const message =
                err?.response?.data?.message ||
                err?.message ||
                "Failed to fetch users";
            return rejectWithValue(message);

        }
    }
)