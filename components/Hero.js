"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <p className="muted">SaaS Premium pour coachs fitness</p>
          <h1 className="title-xl">Pilotez votre business coaching avec précision et style.</h1>
          <p className="muted">
            Centralisez vos clients, programmes, paiements et progression dans une interface pensée pour la performance.
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
            <Link href="/auth" className="btn btn-primary">
              Commencez votre essai gratuit
            </Link>
            <Link href="/produit" className="btn btn-secondary">
              Voir le produit
            </Link>
          </div>
        </motion.div>
        <motion.div
          className="glass hero-card"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          whileHover={{ rotateX: 3, rotateY: -5, y: -3 }}
          style={{ transformStyle: "preserve-3d" }}
        >
          <h3 style={{ marginTop: 0 }}>Vue instantanée</h3>
          <p className="muted">Tout ce qui compte pour un coach, sur un seul écran.</p>
          <div className="metrics">
            <div className="metric">
              <strong>148</strong>
              <span className="muted">Clients actifs</span>
            </div>
            <div className="metric">
              <strong>92%</strong>
              <span className="muted">Rétention mensuelle</span>
            </div>
            <div className="metric">
              <strong>€12.8k</strong>
              <span className="muted">MRR actuel</span>
            </div>
            <div className="metric">
              <strong>+24%</strong>
              <span className="muted">Croissance 30j</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
