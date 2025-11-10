export default function BankingTab() {
  return (
    <div className="p-4">Banking tab (placeholder)</div>
  );
}
import { useState } from "react";
import { api } from "../../infrastructure/api";

export default function BankingTab() {
  const [shipId, setShipId] = useState("R001");
  const [year, setYear] = useState("2024");
  const [cb, setCb] = useState<any>(null);
  const [amount, setAmount] = useState("");

  const loadCB = async () => {
    const res = await api.get("/compliance/cb", { params: { shipId, year } });
    setCb(res.data);
  };

  const bank = async () => {
    await api.post("/banking/bank", { shipId, year, amount: Number(amount) });
    loadCB();
  };

  const apply = async () => {
    await api.post("/banking/apply", { shipId, year, amount: Number(amount) });
    loadCB();
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input value={shipId} onChange={e => setShipId(e.target.value)} className="border p-1" />
        <input value={year} onChange={e => setYear(e.target.value)} className="border p-1" />
        <button className="px-3 py-1 bg-blue-600 text-white" onClick={loadCB}>Load CB</button>
      </div>

      {cb && (
        <div className="space-y-2">
          <div><strong>Current CB:</strong> {cb.cb_before.toFixed(2)}</div>

          <input
            type="number"
            className="border p-1"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />

          <div className="flex gap-2">
            <button disabled={cb.cb_before <= 0} className="px-3 py-1 bg-green-600 text-white disabled:bg-gray-400" onClick={bank}>
              Bank Surplus
            </button>

            <button className="px-3 py-1 bg-orange-600 text-white" onClick={apply}>
              Apply Banked
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
