import { useState } from "react";
import AdminLayout from "./Layouts/AdminLayout";
import { confirmDelete, confirmSaveChanges } from "@/helpers/swalHelper";
import { toastSuccess, toastError } from "@/helpers/toastHelper";
import { useMahasiswa } from "../utils/useMahasiswa";
import { useState } from "react";import { useMahasiswa } from "../utils/useMahasiswa";
import Pagination from "../components/Pagination";



const Mahasiswa = () => {
  const [mahasiswa, setMahasiswa] = useState([
    { id: 1, nama: "Budi Santoso", nim: "22001", prodi: "Informatika" },
    { id: 2, nama: "Sari Wulandari", nim: "22002", prodi: "Sistem Informasi" },
  ]);

  const handleDelete = async (id, nama) => {
    const result = await confirmDelete(nama);
    if (result.isConfirmed) {
      try {
        setMahasiswa(mahasiswa.filter((mhs) => mhs.id !== id));
        toastSuccess(`Data ${nama} berhasil dihapus`);
      } catch {
        toastError("Terjadi kesalahan saat menghapus data");
      }
    }
  };

  const handleUpdate = async () => {
    const result = await confirmSaveChanges();
    if (result.isConfirmed) {
      try {
        // logika update
        toastSuccess("Perubahan berhasil disimpan");
      } catch {
        toastError("Gagal menyimpan perubahan");
      }
    }
  };

  return (
    <AdminLayout>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Data Mahasiswa</h1>

        <button
          onClick={handleUpdate}
          className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Simpan Perubahan
        </button>

        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="py-2 px-4">#</th>
              <th className="py-2 px-4">NIM</th>
              <th className="py-2 px-4">Nama</th>
              <th className="py-2 px-4">Prodi</th>
              <th className="py-2 px-4">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {mahasiswa.map((mhs, index) => (
              <tr key={mhs.id} className="border-t">
                <td className="py-2 px-4">{index + 1}</td>
                <td className="py-2 px-4">{mhs.nim}</td>
                <td className="py-2 px-4">{mhs.nama}</td>
                <td className="py-2 px-4">{mhs.prodi}</td>
                <td className="py-2 px-4">
                  <button
                    onClick={() => handleDelete(mhs.id, mhs.nama)}
                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
            {mahasiswa.length === 0 && (
              <tr>
                <td colSpan="5" className="py-4 text-center text-gray-500">
                  Tidak ada data mahasiswa
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  );
};

export default function Mahasiswa() {
  const { data, isLoading, create, update, remove } = useMahasiswa();
  const [form, setForm] = useState({ nama: "", nim: "" });

  const handleSubmit = e => {
    e.preventDefault();
    create.mutate(form);
    setForm({ nama: "", nim: "" });
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          placeholder="Nama"
          value={form.nama}
          onChange={e => setForm({ ...form, nama: e.target.value })}
          className="border mr-2"
        />
        <input
          type="text"
          placeholder="NIM"
          value={form.nim}
          onChange={e => setForm({ ...form, nim: e.target.value })}
          className="border mr-2"
        />
        <button type="submit" className="bg-blue-500 text-white px-2 py-1 rounded">
          Tambah
        </button>
      </form>

      <ul>
        {data?.map(m => (
          <li key={m.id} className="mb-2">
            {m.nama} - {m.nim}
            <button
              onClick={() => remove.mutate(m.id)}
              className="ml-4 text-red-600"
            >
              Hapus
            </button>
          </li>
        ))}
      </ul>
    </div>
  );

  const { data, isLoading, create, remove } = useMahasiswa();
  const [form, setForm] = useState({ nama: "", nim: "" });

  // pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const start = (currentPage - 1) * itemsPerPage;
  const paginatedData = data?.slice(start, start + itemsPerPage);
  const totalPages = Math.ceil((data?.length || 0) / itemsPerPage);

  const handleSubmit = e => {
    e.preventDefault();
    create.mutate(form);
    setForm({ nama: "", nim: "" });
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <form onSubmit={handleSubmit} className="mb-4 space-x-2">
        <input
          type="text"
          placeholder="Nama"
          value={form.nama}
          onChange={e => setForm({ ...form, nama: e.target.value })}
          className="border px-2"
        />
        <input
          type="text"
          placeholder="NIM"
          value={form.nim}
          onChange={e => setForm({ ...form, nim: e.target.value })}
          className="border px-2"
        />
        <button type="submit" className="bg-blue-500 text-white px-4 py-1 rounded">
          Tambah
        </button>
      </form>

      <table className="w-full border mt-4">
        <thead>
          <tr>
            <th className="border p-2">Nama</th>
            <th className="border p-2">NIM</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {paginatedData?.map(m => (
            <tr key={m.id}>
              <td className="border p-2">{m.nama}</td>
              <td className="border p-2">{m.nim}</td>
              <td className="border p-2">
                <button
                  onClick={() => remove.mutate(m.id)}
                  className="text-red-600"
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}