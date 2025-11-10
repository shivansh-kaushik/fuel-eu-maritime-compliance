import { useEffect, useState } from "react";
import { api } from "../../infrastructure/api";

export default function RoutesTab() {
  const [routes, setRoutes] = useState<any[]>([]);
  
  const load = async () => {
    const res = await api.get("/routes");
    setRoutes(res.data);
  };

  const setBaseline = async (id: number) => {
    await api.post(`/routes/${id}/baseline`);
    load();
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <table className="min-w-full border">
      <thead className="bg-gray-100">
        <tr>
          <th>Route</th><th>Vessel</th><th>Fuel</th><th>Year</th><th>Intensity</th><th>Baseline</th><th></th>
        </tr>
      </thead>
      <tbody>
        {routes.map(r => (
          <tr key={r.routeId} className="border-b text-center">
            <td>{r.routeId}</td>
            <td>{r.vesselType}</td>
            <td>{r.fuelType}</td>
            <td>{r.year}</td>
            <td>{r.ghgIntensity}</td>
            <td>{r.isBaseline ? "✅" : ""}</td>
            <td>
              {!r.isBaseline && (
                <button 
                  className="px-2 py-1 bg-blue-600 text-white rounded"
                  onClick={() => setBaseline(r.id)}
                >
                  Set Baseline
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
