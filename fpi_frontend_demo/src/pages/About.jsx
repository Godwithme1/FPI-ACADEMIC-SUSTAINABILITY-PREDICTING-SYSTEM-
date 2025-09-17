import React from "react";

export default function About(){
  return (
    <div className="max-w-3xl">
      <h2 className="text-xl font-semibold mb-3">About / Methodology</h2>
      <p className="text-sm text-slate-700 mb-3">
        Project: Predicting the sustainability of academic programs at Federal Polytechnic Ilaro (FPI).
        This frontend demo simulates data ingestion and TensorFlow-like predictions in the browser. In the full system, an actual TensorFlow model would run server-side and return probability scores and recommendations.
      </p>
      <ul className="list-disc pl-5 text-sm text-slate-700">
        <li>Upload program or student datasets on the Prediction page.</li>
        <li>Run predictions — the app simulates scores and labels (Low/Medium/High risk).</li>
        <li>Explore results and visual insights on Results and Insights pages.</li>
      </ul>
    </div>
  );
}
