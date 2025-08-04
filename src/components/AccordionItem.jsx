import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const AccordionItem = ({
  materi,
  isActive,
  onToggle,
  onTandaiSelesai,
  onTanyaDosen,
  isSelesai,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleTanya = () => {
    setIsModalOpen(true);
    onTanyaDosen(materi.id); // bisa dipakai untuk tracking
  };

  return (
    <div className="border rounded-lg mb-4 bg-white shadow">
      <div
        className="flex justify-between items-center px-4 py-3 cursor-pointer"
        onClick={onToggle}
      >
        <h2 className="text-lg font-semibold">{materi.judul}</h2>
        {isActive ? <FaChevronUp /> : <FaChevronDown />}
      </div>

      {isActive && (
        <div className="px-4 pb-4">
          <p className="text-gray-700 mb-2">{materi.deskripsi}</p>

          <div className="flex gap-2">
            <button
              onClick={() => onTandaiSelesai(materi.id)}
              className={`px-3 py-1 rounded text-white ${
                isSelesai ? "bg-green-600" : "bg-blue-600 hover:bg-blue-700"
              }`}
              disabled={isSelesai}
            >
              {isSelesai ? "Selesai" : "Tandai Selesai"}
            </button>

            <button
              onClick={handleTanya}
              className="px-3 py-1 rounded bg-yellow-500 text-white hover:bg-yellow-600"
            >
              Tanya Dosen
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccordionItem;
