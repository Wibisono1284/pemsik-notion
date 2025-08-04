// src/api/matkul.js
import axios from "./axios";

export const getAllMatkul = () => axios.get("/matkul");
export const getMatkulById = (id) => axios.get(`/matkul/${id}`);
export const createMatkul = (data) => axios.post("/matkul", data);
export const updateMatkul = (id, data) => axios.put(`/matkul/${id}`, data);
export const deleteMatkul = (id) => axios.delete(`/matkul/${id}`);
