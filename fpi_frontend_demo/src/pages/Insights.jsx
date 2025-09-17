import React, { useEffect, useState } from "react";
import { loadStore } from "../utils/storage";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

export default function Insights(){
  const [summary, setSummary] = useState({ counts: {}, trend: [] });

  useEffect(()=> {
    const s = loadStore();
    const preds = s.predictions || [];
    const counts = { "Low Risk":0, "Medium Risk":0, "High Risk":0 };
    preds.forEach(p => counts[p.label] = (counts[p.label]||0)+1);

    // program distribution
    const programCounts = {};
    preds.forEach(p => programCounts[p.program] = (programCounts[p.program]||0)+1);
    const barData = Object.keys(programCounts).map(k => ({ program: k, count: programCounts[k] }));

    setSummary({ counts, trend: barData });
  }, []);

  const pieData = [
    { name: "Low Risk", value: summary.counts["Low Risk"] || 0 },
    { name: "Medium Risk", value: summary.counts["Medium Risk"] || 0 },
    { name: "High Risk", value: summary.counts["High Risk"] || 0 },
  ];
  const COLORS = ["#10B981","#F59E0B","#EF4444"];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded shadow p-4">
          <h3 className="font-semibold mb-3">Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80} label>
                {pieData.map((entry, idx) => <Cell key={idx} fill={COLORS[idx%COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded shadow p-4">
          <h3 className="font-semibold mb-3">Predictions by Program</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={summary.trend}>
              <XAxis dataKey="program" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#6366F1" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-semibold mb-2">Top Recommendations</h3>
        <ul className="list-disc pl-5 text-sm text-slate-700">
          <li>Programs with high 'High Risk' counts should be prioritized for review.</li>
          <li>Consider staff / funding audits for programs flagged frequently.</li>
          <li>Increase student support for programs showing medium risk trends.</li>
        </ul>
      </div>
    </div>
  )
}
