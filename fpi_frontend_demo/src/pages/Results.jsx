import React, { useEffect, useState } from "react";
import { loadStore, saveStore } from "../utils/storage";

function downloadCSV(rows) {
  if (!rows.length) return;
  const keys = Object.keys(rows[0]);
  const csv = [
    keys.join(","),
    ...rows.map(r => keys.map(k => JSON.stringify(r[k] ?? "")).join(","))
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = "fpi_predictions.csv"; a.click();
  URL.revokeObjectURL(url);
}

export default function Results() {
  const [predictions, setPredictions] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(()=> {
    const store = loadStore();
    setPredictions(store.predictions || []);
  }, []);

  const filtered = predictions.filter(p => {
    const matchesSearch = search.trim() === "" || JSON.stringify(p).toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || p.label === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const clearAll = () => {
    if (!confirm("Clear all saved predictions?")) return;
    const s = loadStore(); s.predictions = []; saveStore(s); setPredictions([]);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <input className="p-2 border rounded flex-1" placeholder="Search results..." value={search} onChange={e=>setSearch(e.target.value)} />
        <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} className="p-2 border rounded">
          <option value="all">All</option>
          <option value="Low Risk">Low Risk</option>
          <option value="Medium Risk">Medium Risk</option>
          <option value="High Risk">High Risk</option>
        </select>
        <button onClick={()=>downloadCSV(filtered.map(p => ({ timestamp: p.timestamp, program: p.program, label: p.label, score: p.score, recommendation: p.recommendation })))}
                className="px-3 py-2 bg-green-600 text-white rounded">Export CSV</button>
        <button onClick={clearAll} className="px-3 py-2 bg-red-600 text-white rounded">Clear All</button>
      </div>

      <div className="bg-white rounded shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-700 text-white">
            <tr>
              <th className="p-2">When</th>
              <th className="p-2">Program</th>
              <th className="p-2">Label</th>
              <th className="p-2">Score</th>
              <th className="p-2">Recommendation</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.id} className="odd:bg-slate-50">
                <td className="p-2">{new Date(r.timestamp).toLocaleString()}</td>
                <td className="p-2">{r.program}</td>
                <td className={`p-2 font-semibold ${r.label==="High Risk"?"text-red-600":r.label==="Medium Risk"?"text-yellow-600":"text-green-600"}`}>{r.label}</td>
                <td className="p-2">{r.score}</td>
                <td className="p-2">{r.recommendation}</td>
              </tr>
            ))}
            {filtered.length === 0 && <tr><td colSpan="5" className="p-4 text-center text-slate-500">No results found</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
