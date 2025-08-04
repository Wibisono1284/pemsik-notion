import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const handleLogout = () => {
    Swal.fire({
      title: "Yakin mau logout?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#aaa",
      confirmButtonText: "Ya, logout",
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem("user");
        navigate("/login");
      }
    });
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">
          Selamat datang, {user?.name || "Mahasiswa"}
        </h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
        >
          Logout
        </button>
      </div>

      <div className="bg-white rounded shadow p-4">
        <p className="mb-2">Progress Belajar:</p>
        <div className="w-full bg-gray-200 rounded-full h-5">
          <div
            className="bg-green-500 h-5 rounded-full"
            style={{ width: "33%" }}
          />
        </div>
        <button
          onClick={() => navigate("/admin/kelas")}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Lanjutkan Belajar
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
