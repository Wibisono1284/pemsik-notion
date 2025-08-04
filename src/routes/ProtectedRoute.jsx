import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Mahasiswa from "./pages/Mahasiswa";
import Dosen from "./pages/Dosen";
import MataKuliah from "./pages/MataKuliah";
import Register from "./pages/Register";
import ProtectedRoute from "./routes/ProtectedRoute";

export default function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("token");
  return isLoggedIn ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Halaman Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Halaman Admin */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/mahasiswa"
          element={
            <ProtectedRoute>
              <Mahasiswa />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/dosen"
          element={
            <ProtectedRoute>
              <Dosen />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/matkul"
          element={
            <ProtectedRoute>
              <MataKuliah />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
