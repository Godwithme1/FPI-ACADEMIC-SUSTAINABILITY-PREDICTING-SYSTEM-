import React from 'react'
export default function DashboardCard({title, value, hint}){
  return (
    <div className="card">
      <div className="text-sm">{title}</div>
      <div className="text-2xl font-bold">{value}</div>
      {hint && <div className="text-xs text-slate-300 mt-1">{hint}</div>}
    </div>
  )
}
