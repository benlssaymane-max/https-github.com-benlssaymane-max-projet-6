"use client";

import { useState } from "react";

export default function ProgramEditor() {
  const [form, setForm] = useState({
    client: "Adam B.",
    title: "Programme force 6 semaines",
    sessions: "4 séances / semaine",
    notes: "Accent sur squat et tractions lestées."
  });
  const [saved, setSaved] = useState(false);

  function onChange(event) {
    setSaved(false);
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  }

  function onSave(event) {
    event.preventDefault();
    setSaved(true);
  }

  return (
    <form onSubmit={onSave} className="glass panel">
      <h3 style={{ marginTop: 0 }}>Création / édition de programme</h3>
      <div className="grid" style={{ gap: 12 }}>
        <label>
          Client
          <select name="client" value={form.client} onChange={onChange}>
            <option>Adam B.</option>
            <option>Nora T.</option>
            <option>Samir D.</option>
          </select>
        </label>
        <label>
          Nom du programme
          <input name="title" value={form.title} onChange={onChange} />
        </label>
        <label>
          Fréquence
          <input name="sessions" value={form.sessions} onChange={onChange} />
        </label>
        <label>
          Notes
          <textarea name="notes" value={form.notes} onChange={onChange} />
        </label>
      </div>
      <button className="btn btn-primary" style={{ marginTop: 12 }} type="submit">
        Enregistrer
      </button>
      {saved ? <p style={{ color: "#8ad5ff" }}>Programme sauvegardé.</p> : null}
    </form>
  );
}
