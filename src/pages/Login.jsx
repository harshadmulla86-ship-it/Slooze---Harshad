import React, { useState } from "react";

export default function Login({ onNavigate }){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [err,setErr]=useState("");

  async function submit(e){
    e.preventDefault();
    try{
      const res = await fetch("http://localhost:8000/auth/login", {
        method:"POST",
        headers:{ "Content-Type":"application/json" },
        body: JSON.stringify({ email, password })
      });
      if(!res.ok) throw new Error("invalid");
      const data = await res.json();
      localStorage.setItem("slooze_token", data.access_token);
      // set user in app by reloading
      window.location.href = "/restaurants";
    }catch(e){
      setErr("Login failed — use seeded emails (see README).");
    }
  }

  return (
    <div className="max-w-md mx-auto bg-white dark:bg-slate-800 p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-3">Login</h2>
      {err && <div className="text-red-500 mb-2">{err}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="email" className="w-full p-2 border rounded"/>
        <input value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="password" type="password" className="w-full p-2 border rounded"/>
        <div className="flex justify-between items-center">
          <button type="submit" className="px-4 py-2 bg-cyan-600 text-white rounded">Login</button>
          <button type="button" onClick={()=>{ setEmail("nick@slooze.local"); setPassword("adminpass"); }} className="text-sm">Use demo admin</button>
        </div>
      </form>
    </div>
  );
}
