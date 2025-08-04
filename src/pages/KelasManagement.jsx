import { useState } from "react";
import { mahasiswa } from "../data/mahasiswa";
import { dosen } from "../data/dosen";
import { matakuliah } from "../data/matakuliah";

export default function KelasManagement() {
  const [kelas, setKelas] = useState([]);
  const [selectedMatkul, setSelectedMatkul] = useState("");
  const [selectedDosen, setSelectedDosen] = useState("");
  const [selectedMahasiswa, setSelectedMahasiswa] = useState([]);

  const handleAddKelas = () => {
    const matkul = matakuliah.find(m => m.id === parseInt(selectedMatkul));
    const dosenTerpilih = dosen.find(d => d.id === parseInt(selectedDosen));

    // Validasi SKS Dosen
    if (dosenTerpilih.sksDiambil + matkul.sks > dosenTerpilih.maxSKS) {
      alert("Dosen melebihi batas maksimal SKS");
      return;
    }

    const mahasiswaTerpilih = mahasiswa.filter(m =>
      selectedMahasiswa.includes(m.id.toString())
    );

    for (const mhs of mahasiswaTerpilih) {
      if (mhs.sksDiambil + matkul.sks > mhs.maxSKS) {
        alert(`Mahasiswa ${mhs.nama} melebihi batas SKS`);
        return;
      }
    }

    // Tambahkan kelas
    const newKelas = {
      matkul,
      dosen: dosenTerpilih,
      mahasiswa: mahasiswaTerpilih,
    };
    setKelas([...kelas, newKelas]);

    // Reset pilihan
    setSelectedMatkul("");
    setSelectedDosen("");
    setSelectedMahasiswa([]);
  };

  return (
    <div className="p-4 space-y-6">
      <h2 className="text-xl font-bold">Pengelolaan Kelas</h2>

      {/* Form Tambah Kelas */}
      <div className="space-y-3">
        <div>
          <label>Mata Kuliah:</label>
          <select
            value={selectedMatkul}
            onChange={e => setSelectedMatkul(e.target.value)}
            className="border rounded ml-2"
          >
            <option value="">-- Pilih --</option>
            {matakuliah.map(m => (
              <option key={m.id} value={m.id}>
                {m.nama} ({m.sks} SKS)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Dosen:</label>
          <select
            value={selectedDosen}
            onChange={e => setSelectedDosen(e.target.value)}
            className="border rounded ml-2"
          >
            <option value="">-- Pilih --</option>
            {dosen.map(d => (
              <option key={d.id} value={d.id}>
                {d.nama} (Diambil: {d.sksDiambil} / {d.maxSKS} SKS)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Mahasiswa:</label>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {mahasiswa.map(m => (
              <label key={m.id}>
                <input
                  type="checkbox"
                  value={m.id}
                  checked={selectedMahasiswa.includes(m.id.toString())}
                  onChange={e => {
                    const value = e.target.value;
                    setSelectedMahasiswa(prev =>
                      prev.includes(value)
                        ? prev.filter(id => id !== value)
                        : [...prev, value]
                    );
                  }}
                />
                <span className="ml-2">
                  {m.nama} (Diambil: {m.sksDiambil} / {m.maxSKS} SKS)
                </span>
              </label>
            ))}
          </div>
        </div>

        <button
          onClick={handleAddKelas}
          className="bg-blue-500 text-white px-4 py-1 rounded"
        >
          Tambah Kelas
        </button>
      </div>

      {/* Daftar Kelas */}
      <div>
        <h3 className="text-lg font-semibold">Daftar Kelas</h3>
        {kelas.map((k, i) => (
          <div key={i} className="border p-2 mt-2 rounded">
            <strong>{k.matkul.nama}</strong> - Dosen: {k.dosen.nama}
            <div>Mahasiswa:</div>
            <ul className="list-disc ml-6">
              {k.mahasiswa.map(m => (
                <li key={m.id}>{m.nama}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
