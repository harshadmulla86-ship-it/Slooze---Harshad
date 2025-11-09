import React from "react";

function decodeToken(){
  const t = localStorage.getItem("slooze_token");
  if(!t) return null;
  try { return JSON.parse(atob(t.split(".")[1])); } catch(e){ return null; }
}

export default function Payments(){
  const user = decodeToken();

  async function update(){
    const uid = prompt("User id to set method for (demo):");
    const method = prompt("Payment method name (Stripe)");
    if(!uid||!method) return;
    const token = localStorage.getItem("slooze_token");
    try{
      const res = await fetch("http://localhost:8000/payments/update", {
        method:"POST",
        headers:{ "Content-Type":"application/json", "Authorization": `Bearer ${token}` },
        body: JSON.stringify({ user_id: uid, method })
      });
      const j = await res.json();
      alert(JSON.stringify(j));
    }catch(e){
      alert("Error updating payment method");
    }
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-3">Payment Methods (Admin only)</h2>
      <p>Only Admin can update payment methods. Try logging in as Nick Fury (nick@slooze.local / adminpass).</p>
      <div className="mt-4">
        <button onClick={update} className="px-3 py-2 bg-cyan-600 text-white rounded">Update Payment Method</button>
      </div>
    </div>
  );
}
