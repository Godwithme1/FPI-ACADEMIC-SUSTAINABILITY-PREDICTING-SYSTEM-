import React, { useState } from "react";
import { loadStore, saveStore } from "../utils/storage";

function fakePredictRow(row, program) {
  // simple rule-based fake predictor using numeric columns if present
  // produce label, score, and reason
  let score = Math.random() * 100;
  // if row has numeric-looking values attempt to bias
  Object.values(row).forEach(v => {
    const n = parseFloat(v);
    if (!isNaN(n)) score = (score + n) / 2;
  });
  const label = score > 70 ? "Low Risk" : score > 40 ? "Medium Risk" : "High Risk";
  const recommendation = label === "Low Risk" ? "Maintain" : label === "Medium Risk" ? "Monitor" : "Review program";
  return { label, score: Math.round(score*100)/100, recommendation, program };
}

export default function Prediction({ onComplete }) {
  const [headers, setHeaders] = useState([]);
  const [rows, setRows] = useState([]);
  const [program, setProgram] = useState("");
  const [previewCount, setPreviewCount] = useState(5);

  const handleFile = e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target.result;
      const lines = text.split(/\r?\n/).filter(Boolean);
      const cols = lines[0].split(",").map(h=>h.trim());
      const parsed = lines.slice(1).map(line => {
        const parts = line.split(",");
        const obj = {};
        cols.forEach((c, i) => obj[c] = parts[i] ? parts[i].trim() : "");
        return obj;
      });
      setHeaders(cols);
      setRows(parsed);
    };
    reader.readAsText(file);
  };

  const runPrediction = () => {
    if (!rows.length) return alert("Upload a CSV first");
    const store = loadStore();
    const preds = rows.map(r => {
      const p = fakePredictRow(r, program || "Unknown Program");
      return {
        id: Date.now() + Math.random(),
        timestamp: new Date().toISOString(),
        row,
        program: p.program,
        label: p.label,
        score: p.score,
        recommendation: p.recommendation
      };
    });
    store.predictions = [...(store.predictions||[]), ...preds];
    // save dataset as well for summary
    store.datasets = store.datasets || [];
    store.datasets.push({ id: Date.now(), program: program || "Unknown", headers, rows });
    saveStore(store);
    alert(`Predicted ${preds.length} rows — saved to Results`);
    if (onComplete) onComplete();
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="font-semibold mb-3">Prediction</h2>
        <p className="text-sm text-slate-600 mb-3">Upload a CSV containing student/program data. We will simulate TensorFlow predictions in the browser.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <input type="text" placeholder="Program name (optional)" value={program} onChange={e=>setProgram(e.target.value)} className="p-2 border rounded"/>
          <input type="file" accept=".csv" onChange={handleFile} className="p-2"/>
          <select className="p-2 border rounded" value={previewCount} onChange={e=>setPreviewCount(Number(e.target.value))}>
            <option value={5}>Preview 5 rows</option>
            <option value={10}>Preview 10 rows</option>
            <option value={20}>Preview 20 rows</option>
          </select>
        </div>

        <div className="mt-4 flex gap-3">
          <button onClick={runPrediction} className="px-4 py-2 bg-green-600 text-white rounded">Run Prediction</button>
          <button onClick={()=>{ setHeaders([]); setRows([]); }} className="px-4 py-2 border rounded">Clear</button>
        </div>
      </div>

      {rows.length > 0 && (
        <div className="bg-white p-4 rounded shadow overflow-auto">
          <h3 className="font-semibold mb-2">Preview rows</h3>
          <table className="min-w-full text-sm border-collapse">
            <thead className="bg-slate-700 text-white">
              <tr>
                {headers.map(h => <th key={h} className="p-2 border">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, previewCount).map((r, idx) => (
                <tr key={idx} className={idx%2 ? "bg-slate-50" : ""}>
                  {headers.map(h => <td key={h} className="p-2 border">{r[h]}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
