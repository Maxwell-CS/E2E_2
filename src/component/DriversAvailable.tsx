import { useState, useEffect } from "react";
import { getDrivers, type profile } from "../api";

function DriverAvailable() {
  const [drivers, setDrivers] = useState<profile[]>([]);
  const [error, setError] = useState<string | null>(null);

  const fetchDrivers = async () => {
    try {
      const driversData = await getDrivers();
      setDrivers(driversData);
    } catch {
      setError("Error al obtener los conductores");
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  return (
    <div className="flex flex-col gap-2 w-full">
      {error && <p className="text-red-500">{error}</p>}

      {drivers.length === 0 && !error && (
        <p className="text-gray-500 text-sm">No hay conductores disponibles</p>
      )}

      {drivers.map((driver) => (
        <div key={driver.id} className="bg-gray-200 p-2 rounded flex justify-between items-center text-sm">
          <span>{driver.firstName} {driver.lastName}</span>
          <span>{driver.rating} ⭐</span>
          {driver.available ? (
            <span className="text-green-500">Disponible</span>
          ) : (
            <span className="text-red-500">No disponible</span>
          )}
        </div>
      ))}
    </div>
  );
}

export default DriverAvailable;