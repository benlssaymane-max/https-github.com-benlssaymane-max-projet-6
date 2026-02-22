"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <Link href="/" className="brand">
          <span className="brand-dot" />
          <span>VoltCoach Pro</span>
        </Link>
        <div className="nav-links">
          <Link href="/produit">Produit</Link>
          <Link href="/dashboard">Dashboard</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/auth">Connexion</Link>
          <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }}>
            <Link href="/auth" className="btn btn-primary">
              Commencez votre essai gratuit
            </Link>
          </motion.div>
        </div>
      </div>
    </nav>
  );
}
