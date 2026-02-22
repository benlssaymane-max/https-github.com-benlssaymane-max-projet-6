"use client";

import { useState } from "react";

export default function MessagingPanel({ seedMessages }) {
  const [messages, setMessages] = useState(seedMessages);
  const [draft, setDraft] = useState("");

  function sendMessage(event) {
    event.preventDefault();
    if (!draft.trim()) return;
    setMessages((prev) => [...prev, { from: "Coach", text: draft.trim() }]);
    setDraft("");
  }

  return (
    <div className="glass panel">
      <h3 style={{ marginTop: 0 }}>Messagerie coach-client</h3>
      <div style={{ display: "grid", gap: 8, maxHeight: 180, overflow: "auto", marginBottom: 10 }}>
        {messages.map((msg, idx) => (
          <div key={`${msg.from}-${idx}`} style={{ padding: 10, borderRadius: 10, background: "rgba(255,255,255,0.04)" }}>
            <strong>{msg.from}: </strong>
            <span>{msg.text}</span>
          </div>
        ))}
      </div>
      <form onSubmit={sendMessage} style={{ display: "flex", gap: 8 }}>
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Écrire un message..." />
        <button className="btn btn-primary" type="submit">
          Envoyer
        </button>
      </form>
    </div>
  );
}
