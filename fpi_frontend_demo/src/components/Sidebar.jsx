import React from "react";

export default function Sidebar({ onNav, onLogout, active }) {
  const items = [
    { key: "dashboard", label: "Dashboard" },
    { key: "prediction", label: "Prediction" },
    { key: "results", label: "Results" },
    { key: "insights", label: "Insights" },
    { key: "profile", label: "Profile" },
    { key: "settings", label: "Settings" },
    { key: "about", label: "About" },
  ];

  return (
    <aside className="w-64 bg-white border-r shadow-sm">
      <div className="p-5 border-b">
        <div className="text-xl font-bold text-green-800">FPI Sustainability</div>
        <div className="text-xs text-slate-500 mt-1">Program Sustainability Predictor — FPI</div>
      </div>

      <nav className="p-4 space-y-1">
        {items.map((it) => (
          <button
            key={it.key}
            onClick={() => onNav(it.key)}
            className={`w-full text-left p-3 rounded-md hover:bg-gray-100 ${
              active === it.key ? "bg-green-50 border-l-4 border-green-600" : ""
            }`}
          >
            {it.label}
          </button>
        ))}
      </nav>

      <div className="mt-auto p-4 border-t">
        <button
          onClick={() => onNav("prediction")}
          className="w-full mb-2 bg-green-600 text-white py-2 rounded"
        >
          Quick Predict
        </button>
        <button
          onClick={onLogout}
          className="w-full bg-red-600 text-white py-2 rounded"
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
