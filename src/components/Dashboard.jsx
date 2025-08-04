import {
  BarChart, Bar,
  PieChart, Pie, Cell,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';

const COLORS = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042"];

const mahasiswaPerMatkul = [
  { nama: "Algoritma", jumlah: 40 },
  { nama: "Pemrograman Web", jumlah: 60 },
  { nama: "Basis Data", jumlah: 35 },
];

const sksPerDosen = [
  { nama: "Pak Joko", sks: 9 },
  { nama: "Bu Rina", sks: 6 },
  { nama: "Pak Andi", sks: 12 },
];

const kelasPerSemester = [
  { semester: "Gasal", jumlah: 15 },
  { semester: "Genap", jumlah: 20 },
];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-12">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      {/* Bar Chart: Mahasiswa per Mata Kuliah */}
      <div>
        <h2 className="text-lg font-semibold mb-2">Mahasiswa per Mata Kuliah</h2>
        <BarChart width={500} height={300} data={mahasiswaPerMatkul}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="nama" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="jumlah" fill="#8884d8" />
        </BarChart>
      </div>

      {/* Pie Chart: SKS per Dosen */}
      <div>
        <h2 className="text-lg font-semibold mb-2">SKS yang Diampu per Dosen</h2>
        <PieChart width={400} height={300}>
          <Pie
            data={sksPerDosen}
            dataKey="sks"
            nameKey="nama"
            cx="50%"
            cy="50%"
            outerRadius={100}
            fill="#8884d8"
            label
          >
            {sksPerDosen.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

      {/* Line Chart: Kelas per Semester */}
      <div>
        <h2 className="text-lg font-semibold mb-2">Jumlah Kelas per Semester</h2>
        <LineChart width={500} height={300} data={kelasPerSemester}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="semester" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="jumlah" stroke="#82ca9d" />
        </LineChart>
      </div>
    </div>
  );
}
