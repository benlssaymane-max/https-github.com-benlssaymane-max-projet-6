"use client";

import { useState } from "react";

export default function PaymentsPanel() {
  const [provider, setProvider] = useState("stripe");
  const [status, setStatus] = useState("");

  async function createCheckout() {
    setStatus("Initialisation du paiement...");
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ provider, amount: 99 })
      });
      const data = await res.json();
      setStatus(data.message || "Session créée");
    } catch (err) {
      setStatus("Erreur paiement");
    }
  }

  return (
    <div className="glass panel">
      <h3 style={{ marginTop: 0 }}>Paiement intégré</h3>
      <p className="muted">Choisissez Stripe ou PayPal pour vos abonnements mensuels.</p>
      <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
        <select value={provider} onChange={(e) => setProvider(e.target.value)} style={{ maxWidth: 200 }}>
          <option value="stripe">Stripe</option>
          <option value="paypal">PayPal</option>
        </select>
        <button className="btn btn-primary" onClick={createCheckout}>
          Lancer un paiement test
        </button>
      </div>
      {status ? <p style={{ color: "#8ad5ff" }}>{status}</p> : null}
    </div>
  );
}
