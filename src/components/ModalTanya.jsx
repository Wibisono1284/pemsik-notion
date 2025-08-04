import { useState } from "react";
import { toast } from "react-toastify";

const ModalTanya = ({ isOpen, onClose }) => {
  const [pertanyaan, setPertanyaan] = useState("");

  const handleKirim = () => {
    toast.success("Pertanyaan berhasil dikirim!");
    setPertanyaan("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white p-4 rounded-lg w-full max-w-md shadow-lg">
        <h2 className="text-xl font-semibold mb-2">Tanya Dosen</h2>
        <textarea
          rows="4"
          className="w-full p-2 border rounded mb-3"
          placeholder="Tulis pertanyaanmu..."
          value={pertanyaan}
          onChange={(e) => setPertanyaan(e.target.value)}
        />
        <div className="flex justify-end gap-2">
          <button
            className="bg-gray-300 px-4 py-1 rounded"
            onClick={onClose}
          >
            Batal
          </button>
          <button
            className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
            onClick={handleKirim}
          >
            Kirim
          </button>
        </div>
      </div>
    </div>
  );
};

export default ModalTanya;
