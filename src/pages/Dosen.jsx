import { useEffect, useState } from "react";
import { getAllDosen, createDosen, updateDosen, deleteDosen } from "@/api/dosen";
import { toastSuccess, toastError } from "@/utils/toast";
import { swalConfirm } from "@/utils/swal";
import AdminLayout from "@/Pages/Layouts/AdminLayout";
import Button from "@/Pages/Layouts/Components/Button";

const Dosen = () => {
  const [dosen, setDosen] = useState([]);
  const [form, setForm] = useState({ nama: "", nidn: "" });
  const [editId, setEditId] = useState(null);

  const fetchData = async () => {
    try {
      const res = await getAllDosen();
      setDosen(res.data);
    } catch {
      toastError("Gagal memuat data dosen");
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
        await updateDosen(editId, form);
        toastSuccess("Dosen diperbarui");
      } else {
        await createDosen(form);
        toastSuccess("Dosen ditambahkan");
      }
      setForm({ nama: "", nidn: "" });
      setEditId(null);
      fetchData();
    } catch {
      toastError("Gagal menyimpan data dosen");
    }
  };

  const handleEdit = (d) => {
    setForm({ nama: d.nama, nidn: d.nidn });
    setEditId(d.id);
  };

  const handleDelete = async (id) => {
    try {
      await swalConfirm("Yakin hapus dosen ini?");
      await deleteDosen(id);
      toastSuccess("Dosen dihapus");
      fetchData();
    } catch {
      toastError("Gagal menghapus data");
    }
  };

  return (
    <AdminLayout title="Data Dosen">
      <form onSubmit={handleSubmit} className="space-y-2 mb-4">
        <input name="nama" placeholder="Nama Dosen" value={form.nama} onChange={handleChange} className="p-2 border rounded w-full" />
        <input name="nidn" placeholder="NIDN" value={form.nidn} onChange={handleChange} className="p-2 border rounded w-full" />
        <Button label={editId ? "Simpan Perubahan" : "Tambah Dosen"} />
      </form>

      <table className="w-full table-auto border">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">Nama</th>
            <th className="border p-2">NIDN</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {dosen.map((d) => (
            <tr key={d.id}>
              <td className="border p-2">{d.nama}</td>
              <td className="border p-2">{d.nidn}</td>
              <td className="border p-2 space-x-2">
                <Button label="Edit" onClick={() => handleEdit(d)} />
                <Button label="Hapus" variant="danger" onClick={() => handleDelete(d.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
};

export default Dosen;
