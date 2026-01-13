import axios from "axios";

const API = axios.create({
    baseURL:"http://localhost:4000/"
});

export const getTransactions = ()=>API.get("/transactions");
export const addTransaction = (data)=>API.post("/transactions",data);
export const update = (id,data)=>API.patch(`/transactions/${id}`,data);
export const deleteTransaction = (id)=>API.delete(`/transactions/${id}`);