// src/App.jsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Mahasiswa from "./pages/Mahasiswa";
import Dosen from "./pages/Dosen";
import MataKuliah from "./pages/MataKuliah";
import ProtectedRoute from "./routes/ProtectedRoute";
import UserManagement from "./pages/UserManagement";
import KelasManagement from "./pages/KelasManagement";
import Dashboard from "./pages/Dashboard";



export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Redirect root to login */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected admin routes */}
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
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute>
            <UserManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/kelas"
          element={
            <ProtectedRoute>
            <KelasManagement />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
            <Dashboard />
            </ProtectedRoute>
          }
        />


      </Routes>
    </BrowserRouter>
  );
}
