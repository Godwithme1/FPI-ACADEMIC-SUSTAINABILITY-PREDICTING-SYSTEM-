import React, { useEffect, useState } from "react";
import { loadStore } from "../utils/storage";

export default function Dashboard({ onNav }) {
  const [summary, setSummary] = useState({
    totalPrograms: 0, totalStudents: 0, predictions: 0, atRisk: 0
  });

  useEffect(()=> {
    const store = loadStore();
    const predictions = store.predictions || [];
    const datasets = store.datasets || [];
    const totalPrograms = new Set(predictions.map(p=>p.program)).size || 12; // fallback
    const totalStudents = datasets.reduce((acc, d) => acc + (d.rows ? d.rows.length : 0), 0);
    const atRisk = predictions.filter(p => p.label === "High Risk").length;
    setSummary({
      totalPrograms,
      totalStudents,
      predictions: predictions.length,
      atRisk
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded shadow">
          <div className="text-sm text-slate-500">Programs</div>
          <div className="text-2xl font-bold text-green-800">{summary.totalPrograms}</div>
        </div>
        <div className="bg-white p-5 rounded shadow">
          <div className="text-sm text-slate-500">Students (uploaded)</div>
          <div className="text-2xl font-bold">{summary.totalStudents}</div>
        </div>
        <div className="bg-white p-5 rounded shadow">
          <div className="text-sm text-slate-500">Predictions</div>
          <div className="text-2xl font-bold">{summary.predictions}</div>
        </div>
        <div className="bg-white p-5 rounded shadow">
          <div className="text-sm text-slate-500">High Risk</div>
          <div className="text-2xl font-bold text-red-600">{summary.atRisk}</div>
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h3 className="font-semibold mb-3">Quick Actions</h3>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-green-600 text-white rounded" onClick={()=> onNav("prediction")}>New Prediction</button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded" onClick={()=> onNav("results")}>View Results</button>
          <button className="px-4 py-2 bg-orange-500 text-white rounded" onClick={()=> onNav("insights")}>View Insights</button>
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <h3 className="font-semibold mb-3">About this project</h3>
        <p className="text-sm text-slate-600">
          This system simulates TensorFlow-based sustainability predictions for academic programs at Federal Polytechnic Ilaro (FPI).
          Use the Prediction page to upload program/student data and run predictions. Results are stored locally in your browser for this demo.
        </p>
      </div>
    </div>
  );
}
