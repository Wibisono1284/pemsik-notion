// src/api/dosen.js
import axios from "./axios";

export const getAllDosen = () => axios.get("/dosen");
export const getDosenById = (id) => axios.get(`/dosen/${id}`);
export const createDosen = (data) => axios.post("/dosen", data);
export const updateDosen = (id, data) => axios.put(`/dosen/${id}`, data);
export const deleteDosen = (id) => axios.delete(`/dosen/${id}`);
