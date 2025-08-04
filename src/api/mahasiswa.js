import axios from "axios";

const API = "http://localhost:3000/mahasiswa";

export const getMahasiswa = async () => {
  const res = await axios.get(API);
  return res.data;
};

export const addMahasiswa = async data => {
  const res = await axios.post(API, data);
  return res.data;
};

export const updateMahasiswa = async ({ id, ...data }) => {
  const res = await axios.put(`${API}/${id}`, data);
  return res.data;
};

export const deleteMahasiswa = async id => {
  const res = await axios.delete(`${API}/${id}`);
  return res.data;
};
