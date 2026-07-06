import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { completeTrip, getProfile, getTripById, rateTrip, type profile, type Trip, type TripStatus } from "../api";
import StatusBadge from "./StatusBadge";

function TripDetail() {
  const { id } = useParams();
  const tripId = Number(id);
  const navigate = useNavigate();

  const [user, setUser] = useState<profile | null>(null);
  const [trip, setTrip] = useState<Trip | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const statusRef = useRef<TripStatus | null>(null);
  useEffect(() => {
    statusRef.current = trip?.status ?? null;
  }, [trip]);

  useEffect(() => {
    getProfile().then(setUser).catch(() => {});
  }, []);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const data = await getTripById(tripId);
        setTrip(data);
      } catch (err: any) {
        setError(err.response?.data?.message || "Error en el servidor");
      }
    };

    fetchTrip();

    const interval = setInterval(() => {
      if (statusRef.current === "PENDING" || statusRef.current === "IN_PROGRESS") {
        fetchTrip();
      }
    }, 4000);

    return () => clearInterval(interval);
  }, [tripId]);

  const handleComplete = async () => {
    try {
      const data = await completeTrip(tripId);
      setTrip(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Error en el servidor");
    }
  };

  const handleRate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const data = await rateTrip(tripId, { rating, comment: comment.trim() || undefined });
      setTrip(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Error en el servidor");
    }
  };

  const isDriver = user?.role === "DRIVER";

  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="bg-gray-100 p-8 rounded flex flex-col gap-3 w-96">

        {error && <p className="text-red-500">{error}</p>}

        {trip && (
          <>
            <p className="font-semibold">{trip.pickupAddress} → {trip.dropoffAddress}</p>
            <StatusBadge status={trip.status} />

            {!isDriver && (
              <>
                {trip.driver ? (
                  <p className="bg-gray-300 p-2 rounded">
                    Conductor: {trip.driver.firstName} {trip.driver.lastName} ({trip.driver.rating} ⭐)
                  </p>
                ) : (
                  <p className="text-gray-500">Buscando conductor...</p>
                )}

                {trip.status === "COMPLETED" && trip.passengerRating === null && (
                  <form onSubmit={handleRate} className="flex flex-col gap-2">
                    <label className="text-sm">Calificar viaje</label>
                    <select
                      value={rating}
                      onChange={(e) => setRating(Number(e.target.value))}
                      className="bg-gray-300 p-2 rounded outline-none"
                    >
                      {[1, 2, 3, 4, 5].map((n) => (
                        <option key={n} value={n}>{n} ⭐</option>
                      ))}
                    </select>
                    <input
                      placeholder="Comentario (opcional)"
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      className="bg-gray-300 p-2 rounded outline-none"
                    />
                    <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded">
                      Calificar
                    </button>
                  </form>
                )}

                {trip.status === "COMPLETED" && trip.passengerRating !== null && (
                  <p className="bg-gray-300 p-2 rounded">
                    Tu calificación: {trip.passengerRating} ⭐
                    {trip.ratingComment && ` — "${trip.ratingComment}"`}
                  </p>
                )}
              </>
            )}

            {isDriver && (
              <>
                <p className="bg-gray-300 p-2 rounded">
                  Pasajero: {trip.passenger.firstName} {trip.passenger.lastName}
                </p>
                <p className="bg-gray-300 p-2 rounded">{trip.passenger.email}</p>

                {trip.status === "IN_PROGRESS" && (
                  <button
                    type="button"
                    onClick={handleComplete}
                    className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded"
                  >
                    Completar viaje
                  </button>
                )}

                {trip.status === "COMPLETED" && (
                  <p className="text-green-600">
                    Viaje completado
                    {trip.passengerRating !== null && ` — calificación recibida: ${trip.passengerRating} ⭐`}
                  </p>
                )}
              </>
            )}
          </>
        )}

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

export default TripDetail;
