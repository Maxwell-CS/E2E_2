import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProfile, getTrips, logout, type profile, type Trip } from "../api";
import StatusBadge from "./StatusBadge";

function PassengerDashboard() {
  const [user, setUser] = useState<profile | null>(null);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      setError(null);
      try {
        const [profileData, tripsData] = await Promise.all([getProfile(), getTrips()]);
        setUser(profileData);
        setTrips(tripsData);
      } catch (err: any) {
        setError(err.response?.data?.message || "Error en el servidor");
      }
    };

    load();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="bg-gray-100 p-8 rounded flex flex-col gap-3 w-96">

        {error && <p className="text-red-500">{error}</p>}

        {user && (
          <p className="text-lg font-semibold">Hola, {user.firstName} {user.lastName}</p>
        )}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigate("/passenger/request")}
            className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded flex-1"
          >
            Pedir viaje
          </button>
          <button
            type="button"
            onClick={() => navigate("/history")}
            className="bg-gray-300 hover:bg-gray-400 p-2 rounded"
          >
            Historial
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="bg-gray-300 hover:bg-gray-400 p-2 rounded"
          >
            Salir
          </button>
        </div>

        <p className="font-semibold mt-2">Mis viajes</p>
        <div className="flex flex-col gap-2">
          {trips.length === 0 && <p className="text-gray-500 text-sm">Aún no tienes viajes</p>}

          {trips.map((trip) => (
            <div
              key={trip.id}
              onClick={() => navigate(`/trips/${trip.id}`)}
              className="bg-gray-300 hover:bg-gray-400 p-2 rounded flex justify-between items-center cursor-pointer"
            >
              <span>{trip.pickupAddress} → {trip.dropoffAddress}</span>
              <StatusBadge status={trip.status} />
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default PassengerDashboard;
