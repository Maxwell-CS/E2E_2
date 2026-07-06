import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyDriverTrips, getProfile, getTrips, type Trip, type TripStatus } from "../api";
import StatusBadge from "./StatusBadge";

function History() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [filter, setFilter] = useState<TripStatus | "ALL">("ALL");
  const [error, setError] = useState<string | null>(null);
  const [isDriver, setIsDriver] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const profile = await getProfile();
        const driver = profile.role === "DRIVER";
        setIsDriver(driver);
        const data = driver ? await getMyDriverTrips() : await getTrips();
        setTrips(data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Error en el servidor");
      }
    };

    load();
  }, []);

  const filteredTrips = filter === "ALL" ? trips : trips.filter((trip) => trip.status === filter);

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="bg-gray-100 p-8 rounded flex flex-col gap-3 w-full max-w-2xl">

        <p className="text-lg font-semibold">Historial de viajes</p>

        {error && <p className="text-red-500">{error}</p>}

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value as TripStatus | "ALL")}
          className="bg-gray-300 p-2 rounded outline-none w-48"
        >
          <option value="ALL">Todos</option>
          <option value="PENDING">PENDING</option>
          <option value="IN_PROGRESS">IN_PROGRESS</option>
          <option value="COMPLETED">COMPLETED</option>
        </select>

        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-gray-300">
              <th className="p-2">Origen</th>
              <th className="p-2">Destino</th>
              <th className="p-2">{isDriver ? "Pasajero" : "Conductor"}</th>
              <th className="p-2">Estado</th>
            </tr>
          </thead>
          <tbody>
            {filteredTrips.map((trip) => (
              <tr
                key={trip.id}
                onClick={() => navigate(`/trips/${trip.id}`)}
                className="border-b border-gray-200 hover:bg-gray-200 cursor-pointer"
              >
                <td className="p-2">{trip.pickupAddress}</td>
                <td className="p-2">{trip.dropoffAddress}</td>
                <td className="p-2">
                  {isDriver
                    ? `${trip.passenger.firstName} ${trip.passenger.lastName}`
                    : trip.driver
                      ? `${trip.driver.firstName} ${trip.driver.lastName}`
                      : "—"}
                </td>
                <td className="p-2"><StatusBadge status={trip.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredTrips.length === 0 && <p className="text-gray-500 text-sm">No hay viajes para mostrar</p>}

        <button
          type="button"
          onClick={() => navigate(isDriver ? "/driver" : "/passenger")}
          className="text-blue-500 hover:text-blue-600 p-2"
        >
          Volver
        </button>

      </div>
    </div>
  );
}

export default History;
