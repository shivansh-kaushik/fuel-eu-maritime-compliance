export default function PoolingTab() {
  return (
    <div className="p-4">Pooling tab (placeholder)</div>
  );
}
import { useState, useEffect } from "react";
import { api } from "../../infrastructure/api";

export default function PoolingTab() {
  const [year, setYear] = useState("2024");
  const [ships, setShips] = useState<any[]>([]);

  const load = async () => {
    const res = await api.get("/compliance/adjusted-cb", { params: { year } });
    setShips(res.data);
  };

  const createPool = async () => {
    await api.post("/pools", { members: ships.map(s => s.shipId), year });
    load();
  };

  useEffect(() => {
    load();
  }, []);

  const sum = ships.reduce((a, b) => a + b.adjusted, 0);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input value={year} onChange={e => setYear(e.target.value)} className="border p-1" />
        <button className="px-3 py-1 bg-blue-600 text-white" onClick={load}>Load</button>
      </div>

      <table className="min-w-full border">
        <thead className="bg-gray-100">
          <tr>
            <th>Ship</th><th>Before</th><th>After</th>
          </tr>
        </thead>
        <tbody>
          {ships.map(s => (
            <tr key={s.shipId} className="border-b text-center">
              <td>{s.shipId}</td>
              <td>{s.cb_before.toFixed(2)}</td>
              <td>{s.adjusted.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div><strong>Total Pool CB:</strong> {sum.toFixed(2)}</div>

      <button
        disabled={sum < 0}
        className="px-3 py-2 bg-purple-600 text-white rounded disabled:bg-gray-400"
        onClick={createPool}
      >
        Create Pool
      </button>
    </div>
  );
}
