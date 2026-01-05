import axios from "axios";
import type { UserState } from "../../types/types";

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function getUsers():Promise<UserState[]> {
    const res = await axios.get<UserState[]>(`${BASE_URL}/users`,{
        headers:{
            "Content-Type": "application/json",
        }
    });
    return res.data;
}