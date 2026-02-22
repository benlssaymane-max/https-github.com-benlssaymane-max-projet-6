import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { clients } from "@/lib/data";

export const metadata = {
  title: "Admin | VoltCoach Pro",
  description: "Vue admin: activité globale, revenus et gestion des coachs."
};

export default function AdminPage() {
  const mrr = 12840;
  const activeCoaches = 37;
  const activeClients = clients.length * activeCoaches;

  return (
    <>
      <Navbar />
      <section className="section">
        <div className="container">
          <p className="muted">Dashboard admin</p>
          <h1 className="title-lg">Pilotage plateforme</h1>
          <div className="dashboard-grid" style={{ marginTop: 16 }}>
            <div className="glass panel">
              <h3 style={{ marginTop: 0 }}>KPIs</h3>
              <p>MRR: <strong>{mrr.toLocaleString("fr-FR")} €</strong></p>
              <p>Coachs actifs: <strong>{activeCoaches}</strong></p>
              <p>Clients actifs: <strong>{activeClients}</strong></p>
            </div>
            <div className="glass panel">
              <h3 style={{ marginTop: 0 }}>Actions admin</h3>
              <ul style={{ paddingLeft: 18, lineHeight: 1.8 }}>
                <li>Valider nouveaux comptes coach</li>
                <li>Suivre churn et taux de conversion</li>
                <li>Gérer facturation globale</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
