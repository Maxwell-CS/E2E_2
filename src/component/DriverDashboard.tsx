import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { acceptTrip, getMyDriverTrips, getPendingTrips, getProfile, logout, type profile, type Trip } from "../api";

function DriverDashboard() {
  const [user, setUser] = useState<profile | null>(null);
  const [pendingTrips, setPendingTrips] = useState<Trip[]>([]);
  const [myTrips, setMyTrips] = useState<Trip[]>([]);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const loadData = async () => {
    setError(null);
    try {
      const [profileData, pending, mine] = await Promise.all([
        getProfile(),
        getPendingTrips(),
        getMyDriverTrips(),
      ]);
      setUser(profileData);
      setPendingTrips(pending);
      setMyTrips(mine);
    } catch (err: any) {
      setError(err.response?.data?.message || "Error en el servidor");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAccept = async (tripId: number) => {
    try {
      await acceptTrip(tripId);
      navigate(`/trips/${tripId}`);
    } catch (err: any) {
      setError(err.response?.data?.message || "Error en el servidor");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const activeTrip = myTrips.find((trip) => trip.status === "IN_PROGRESS");

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="bg-gray-100 p-8 rounded flex flex-col gap-3 w-96">

        {error && <p className="text-red-500">{error}</p>}

        {user && (
          <p className="text-lg font-semibold">
            Hola, {user.firstName} {user.lastName} — {user.rating} ⭐
          </p>
        )}

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => navigate("/history")}
            className="bg-gray-300 hover:bg-gray-400 p-2 rounded flex-1"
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

        {activeTrip && (
          <div className="bg-blue-100 p-3 rounded flex flex-col gap-2">
            <p className="font-semibold">Viaje activo</p>
            <p>{activeTrip.pickupAddress} → {activeTrip.dropoffAddress}</p>
            <p className="text-sm">Pasajero: {activeTrip.passenger.firstName} {activeTrip.passenger.lastName}</p>
            <button
              type="button"
              onClick={() => navigate(`/trips/${activeTrip.id}`)}
              className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded"
            >
              Completar viaje
            </button>
          </div>
        )}

        {!activeTrip && (
          <>
            <p className="font-semibold mt-2">Viajes pendientes</p>
            <div className="flex flex-col gap-2">
              {pendingTrips.length === 0 && <p className="text-gray-500 text-sm">No hay viajes pendientes</p>}

              {pendingTrips.map((trip) => (
                <div key={trip.id} className="bg-gray-300 p-2 rounded flex justify-between items-center">
                  <span>{trip.pickupAddress} → {trip.dropoffAddress}</span>
                  <button
                    type="button"
                    onClick={() => handleAccept(trip.id)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Aceptar
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default DriverDashboard;
