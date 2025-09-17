import React from "react";

const titles = {
  dashboard: "Dashboard",
  prediction: "Prediction",
  results: "Results",
  insights: "Insights",
  profile: "Profile",
  settings: "Settings",
  about: "About",
};

export default function Header({ page }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold text-green-800">{titles[page] || "Dashboard"}</h1>
        <p className="text-sm text-slate-500">Predicting the sustainability of academic programs (FPI)</p>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-sm text-slate-600">Signed in as <strong>Researcher</strong></div>
      </div>
    </div>
  );
}
