import type { RootState } from "../store";

export const selecteAllusers = (state:RootState)=>state.usersData.data;
export const selectUsersLoading = (state:RootState)=>state.usersData.loading;
export const selectUsersError = (state:RootState)=>state.usersData.error;