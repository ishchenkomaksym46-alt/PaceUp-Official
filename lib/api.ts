import axios from "axios";

export const api = axios.create({
    baseURL: 'https://paceup-official-backend.onrender.com',
    withCredentials: true
})