import { useEffect, useState } from "react";
import { getAllMatkul, createMatkul, updateMatkul, deleteMatkul } from "@/api/matkul";
import { toastSuccess, toastError } from "@/utils/toast";
import { swalConfirm } from "@/utils/swal";
import AdminLayout from "@/Pages/Layouts/AdminLayout";
import Button from "@/Pages/Layouts/Components/Button";

const MataKuliah = () => {
  const [matkul, setMatkul] = useState([]);
  const [form, setForm] = useState({ nama: "", kode: "" });
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    try {
      const res = await getAllMatkul();
      setMatkul(res.data);
    } catch {
      toastError("Gagal memuat data mata kuliah");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await swalConfirm("Simpan perubahan?");
        await updateMatkul(editId, form);
        toastSuccess("Mata kuliah diperbarui");
      } else {
        await createMatkul(form);
        toastSuccess("Mata kuliah ditambahkan");
      }
      setForm({ nama: "", kode: "" });
      setEditId(null);
      fetchData();
    } catch {
      toastError("Gagal menyimpan data mata kuliah");
    }
  };

  const handleEdit = (m) => {
    setForm({ nama: m.nama, kode: m.kode });
    setEditId(m.id);
  };

  const handleDelete = async (id) => {
    try {
      await swalConfirm("Yakin hapus mata kuliah ini?");
      await deleteMatkul(id);
      toastSuccess("Mata kuliah dihapus");
      fetchData();
    } catch {
      toastError("Gagal menghapus data");
    }
  };

  return (
    <AdminLayout title="Data Mata Kuliah">
      <form onSubmit={handleSubmit} className="space-y-2 mb-4">
        <input name="nama" placeholder="Nama Mata Kuliah" value={form.nama} onChange={handleChange} className="p-2 border rounded w-full" />
        <input name="kode" placeholder="Kode MK" value={form.kode} onChange={handleChange} className="p-2 border rounded w-full" />
        <Button label={editId ? "Simpan Perubahan" : "Tambah MK"} />
      </form>

      <table className="w-full table-auto border">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Nama</th>
            <th className="border p-2">Kode</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {matkul.map((m) => (
            <tr key={m.id}>
              <td className="border p-2">{m.nama}</td>
              <td className="border p-2">{m.kode}</td>
              <td className="border p-2 space-x-2">
                <Button label="Edit" onClick={() => handleEdit(m)} />
                <Button label="Hapus" variant="danger" onClick={() => handleDelete(m.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
};

export default MataKuliah;
