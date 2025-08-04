import { useState } from "react";
import { registerUser } from "@/api/auth";
import { toast } from "react-toastify";

const Register = () => {
  const [form, setForm] = useState({ username: "", password: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser(form);
      toast.success("Registrasi berhasil!");
    } catch (err) {
      toast.error("Registrasi gagal!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Registrasi User</h2>
      <input type="text" name="username" placeholder="Username" onChange={handleChange} className="w-full mb-2 p-2 border" />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} className="w-full mb-2 p-2 border" />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">Register</button>
    </form>
  );
};

export default Register;
