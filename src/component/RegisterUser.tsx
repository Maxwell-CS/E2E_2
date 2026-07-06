import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { userRegister } from "../api";

function UsersRegister () {
  
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: "PASSENGER" as "PASSENGER" | "DRIVER"
  });
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const navigate = useNavigate();

  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    
    if (Object.values(form).some((value) => !value.trim())) {
      setError("Todos los campos son obligatorios");
      return; 
    }

    
    try {
      await userRegister(form);
      setSuccess("Registro exitoso");
      navigate(form.role === "DRIVER" ? "/driver" : "/passenger");
    } catch (err: any) {
      setError(err.response?.data?.message || "Error en el servidor");
    }
  };

  return (
    
    <div className="flex items-center justify-center min-h-screen bg-white">
      <form onSubmit={handleSubmit} className="bg-gray-100 p-8 rounded flex flex-col gap-3 w-80">

        {error && <p className="text-red-500">{error}</p>}
        {success && <p className="text-green-500">{success}</p>}

        <input
          name="firstName"
          placeholder="firstName"
          onChange={handleChange}
          className="bg-gray-300 hover:bg-gray-400 p-2 rounded outline-none"
        />

        <input
          name="lastName"
          placeholder="lastName"
          onChange={handleChange}
          className="bg-gray-300 hover:bg-gray-400 p-2 rounded outline-none"
        />

        <input
          name="email"
          placeholder="email"
          onChange={handleChange}
          className="bg-gray-300 hover:bg-gray-400 p-2 rounded outline-none"
        />

        <input
          name="password"
          placeholder="password"
          type="password"
          onChange={handleChange}
          className="bg-gray-300 hover:bg-gray-400 p-2 rounded outline-none"
        />

        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          className="bg-gray-300 hover:bg-gray-400 p-2 rounded outline-none"
        >
          <option value="PASSENGER">Pasajero</option>
          <option value="DRIVER">Conductor</option>
        </select>

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded"
        >
          Registrarse
        </button>

      </form>
    </div>
  );
}

export default UsersRegister;