"use client";

import { motion } from "framer-motion";

const features = [
  {
    tag: "Suivi clients",
    title: "Fiches clients intelligentes",
    text: "Historique complet, objectifs, disponibilités et notes d'accompagnement en temps réel."
  },
  {
    tag: "Programmes auto",
    title: "Programmes générés automatiquement",
    text: "Templates personnalisables, cycles progressifs et duplication instantanée par profil."
  },
  {
    tag: "Paiements",
    title: "Paiement intégré",
    text: "Abonnements mensuels Stripe ou PayPal, relances automatiques et suivi de revenus."
  }
];

export default function Features3D() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="title-lg">Fonctionnalités 3D</h2>
        <p className="muted">Chaque module est conçu pour réduire l'opérationnel et augmenter votre impact client.</p>
        <div className="feature-grid" style={{ marginTop: 20 }}>
          {features.map((feature, i) => (
            <motion.article
              key={feature.title}
              className="glass feature-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <span className="feature-chip">{feature.tag}</span>
              <h3>{feature.title}</h3>
              <p className="muted">{feature.text}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
