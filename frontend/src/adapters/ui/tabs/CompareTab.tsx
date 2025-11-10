export default function CompareTab() {
  return (
    <div className="p-4">Compare tab (placeholder)</div>
  );
}
import { useEffect, useState } from "react";
import { api } from "../../infrastructure/api";

export default function CompareTab() {
  const [rows, setRows] = useState<any[]>([]);

  useEffect(() => {
    api.get("/routes/comparison").then((res) => setRows(res.data));
  }, []);

  return (
    <table className="min-w-full border">
      <thead className="bg-gray-100">
        <tr>
          <th>Route</th>
          <th>Baseline GHG</th>
          <th>Comparison GHG</th>
          <th>% Difference</th>
          <th>Compliant</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.routeId} className="border-b text-center">
            <td>{r.routeId}</td>
            <td>{r.baseline}</td>
            <td>{r.comparison}</td>
            <td>{r.percentDiff.toFixed(2)}%</td>
            <td>{r.compliant ? "✅" : "❌"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
