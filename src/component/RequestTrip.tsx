import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { requestTrip } from "../api";
import DriversAvailable from "./DriversAvailable";

function RequestTrip() {
  const [form, setForm] = useState({ pickupAddress: "", dropoffAddress: "" });
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (Object.values(form).some((value) => !value.trim())) {
      setError("Todos los campos son obligatorios");
      return;
    }

    try {
      const trip = await requestTrip(form);
      navigate(`/trips/${trip.id}`);
    } catch (err: any) {
      setError(err.response?.data?.message || "Error en el servidor");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <form onSubmit={handleSubmit} className="bg-gray-100 p-8 rounded flex flex-col gap-3 w-96">

        {error && <p className="text-red-500">{error}</p>}

        <p className="font-semibold">Conductores disponibles</p>
        <DriversAvailable />

        <input
          name="pickupAddress"
          placeholder="Dirección de origen"
          onChange={handleChange}
          className="bg-gray-300 hover:bg-gray-400 p-2 rounded outline-none"
        />

        <input
          name="dropoffAddress"
          placeholder="Dirección de destino"
          onChange={handleChange}
          className="bg-gray-300 hover:bg-gray-400 p-2 rounded outline-none"
        />

        <button
          type="submit"
          className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded"
        >
          Pedir viaje
        </button>

        <button
          type="button"
          onClick={() => navigate("/passenger")}
          className="text-blue-500 hover:text-blue-600 p-2"
        >
          Volver
        </button>

      </form>
    </div>
  );
}

export default RequestTrip;
