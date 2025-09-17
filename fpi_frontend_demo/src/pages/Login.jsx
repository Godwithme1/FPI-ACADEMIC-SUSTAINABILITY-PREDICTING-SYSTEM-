import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");

  const submit = (e) => {
    e.preventDefault();
    // simple demo check (accept any non-empty)
    if (!email || !pw) return alert("Enter email and password");
    onLogin();
  };

  return (
    <form onSubmit={submit} className="bg-white p-6 rounded shadow w-full max-w-md">
      <h2 className="text-xl font-semibold mb-4">Sign in to FPI Predictor</h2>
      <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" className="w-full border p-2 rounded mb-3" />
      <input type="password" value={pw} onChange={e=>setPw(e.target.value)} placeholder="Password" className="w-full border p-2 rounded mb-4" />
      <button type="submit" className="w-full bg-green-600 text-white py-2 rounded">Sign In</button>
    </form>
  );
}
