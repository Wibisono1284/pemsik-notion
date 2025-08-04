import { useState } from "react";
import { modulMateri } from "../utils/dummyData";
import AccordionItem from "../components/AccordionItem";
import ModalTanya from "../components/ModalTanya";
import ProgressBar from "../components/ProgressBar";

const Kelas = () => {
  const [activeId, setActiveId] = useState(null);
  const [selesaiIds, setSelesaiIds] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleToggle = (id) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  const handleTandaiSelesai = (id) => {
    if (!selesaiIds.includes(id)) {
      setSelesaiIds([...selesaiIds, id]);
    }
  };

  const handleTanyaDosen = () => {
    setIsModalOpen(true);
  };

  const progress = Math.round((selesaiIds.length / modulMateri.length) * 100);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Daftar Materi</h1>
      <ProgressBar value={progress} />

      <div className="mt-4">
        {modulMateri.map((materi) => (
          <AccordionItem
            key={materi.id}
            materi={materi}
            isActive={materi.id === activeId}
            onToggle={() => handleToggle(materi.id)}
            onTandaiSelesai={handleTandaiSelesai}
            onTanyaDosen={handleTanyaDosen}
            isSelesai={selesaiIds.includes(materi.id)}
          />
        ))}
      </div>

      <ModalTanya isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default Kelas;
