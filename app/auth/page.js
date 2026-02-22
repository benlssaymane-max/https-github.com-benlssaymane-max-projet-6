"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AuthPage() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", name: "" });
  const [feedback, setFeedback] = useState("");

  function updateField(event) {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  }

  async function onSubmit(event) {
    event.preventDefault();
    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    setFeedback(data.message);
  }

  return (
    <>
      <Navbar />
      <section className="section">
        <div className="container" style={{ maxWidth: 520 }}>
          <div className="glass panel">
            <h1 style={{ marginTop: 0 }}>{mode === "login" ? "Connexion" : "Inscription"}</h1>
            <p className="muted">Accédez à votre espace coach et commencez votre essai gratuit.</p>
            <form onSubmit={onSubmit} className="grid" style={{ gap: 12 }}>
              {mode === "register" ? (
                <label>
                  Nom complet
                  <input name="name" value={form.name} onChange={updateField} required />
                </label>
              ) : null}
              <label>
                Email
                <input type="email" name="email" value={form.email} onChange={updateField} required />
              </label>
              <label>
                Mot de passe
                <input type="password" name="password" value={form.password} onChange={updateField} required />
              </label>
              <button type="submit" className="btn btn-primary">
                {mode === "login" ? "Se connecter" : "Créer mon compte"}
              </button>
            </form>
            <button
              className="btn btn-secondary"
              onClick={() => {
                setMode((prev) => (prev === "login" ? "register" : "login"));
                setFeedback("");
              }}
              style={{ marginTop: 10 }}
            >
              {mode === "login" ? "Créer un compte" : "Déjà un compte ? Connexion"}
            </button>
            {feedback ? <p style={{ color: "#8ad5ff" }}>{feedback}</p> : null}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
