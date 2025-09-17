import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";

import Dashboard from "./pages/Dashboard";
import Prediction from "./pages/Prediction";
import Results from "./pages/Results";
import Insights from "./pages/Insights";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import About from "./pages/About";
import Login from "./pages/Login";

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [loggedIn, setLoggedIn] = useState(false);

  // keep last page on reload
  useEffect(()=> {
    const p = localStorage.getItem("fpi_page");
    if (p) setPage(p);
  }, []);
  useEffect(()=> localStorage.setItem("fpi_page", page), [page]);

  if (!loggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <Login onLogin={() => setLoggedIn(true)} />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar onNav={setPage} onLogout={() => setLoggedIn(false)} active={page}/>
      <div className="flex-1 p-6">
        <Header page={page} />
        <div className="mt-4">
          {page === "dashboard" && <Dashboard onNav={setPage} />}
          {page === "prediction" && <Prediction onComplete={() => setPage("results")} />}
          {page === "results" && <Results />}
          {page === "insights" && <Insights />}
          {page === "profile" && <Profile />}
          {page === "settings" && <Settings />}
          {page === "about" && <About />}
        </div>
      </div>
    </div>
  );
}
