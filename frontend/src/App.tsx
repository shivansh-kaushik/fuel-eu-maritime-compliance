import { useState } from "react";
import RoutesTab from "./adapters/ui/tabs/RoutesTab";
import CompareTab from "./adapters/ui/tabs/CompareTab";
import BankingTab from "./adapters/ui/tabs/BankingTab";
import PoolingTab from "./adapters/ui/tabs/PoolingTab";

export default function App() {
  const [tab, setTab] = useState("routes");

  const tabs = [
    { id: "routes", label: "Routes" },
    { id: "compare", label: "Compare" },
    { id: "banking", label: "Banking" },
    { id: "pooling", label: "Pooling" },
  ];

  return (
    <div className="p-6 space-y-4">
      <div className="flex gap-4 border-b pb-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 ${tab === t.id ? "font-bold border-b-2 border-blue-600" : ""}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "routes" && <RoutesTab />}
      {tab === "compare" && <CompareTab />}
      {tab === "banking" && <BankingTab />}
      {tab === "pooling" && <PoolingTab />}
    </div>
  );
}
