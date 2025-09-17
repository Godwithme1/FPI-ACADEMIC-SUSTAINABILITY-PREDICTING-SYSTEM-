import React, { useState, useEffect } from "react";

export default function Settings(){
  const [darkMode, setDarkMode] = useState(false);

  useEffect(()=> {
    const v = localStorage.getItem("fpi_dark_mode") === "1";
    setDarkMode(v);
    if (v) document.documentElement.classList.add("dark"); else document.documentElement.classList.remove("dark");
  },[]);

  const toggle = () => {
    const v = !darkMode;
    setDarkMode(v);
    localStorage.setItem("fpi_dark_mode", v? "1":"0");
    if (v) document.documentElement.classList.add("dark"); else document.documentElement.classList.remove("dark");
  };

  return (
    <div className="max-w-3xl">
      <h2 className="text-xl font-semibold mb-4">Settings</h2>
      <div className="bg-white p-5 rounded shadow">
        <div className="flex items-center justify-between">
          <div>Dark Mode</div>
          <input type="checkbox" checked={darkMode} onChange={toggle} />
        </div>
      </div>
    </div>
  );
}
