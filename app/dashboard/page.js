import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ClientTable from "@/components/ClientTable";
import ProgramEditor from "@/components/ProgramEditor";
import PerformanceChart from "@/components/PerformanceChart";
import MessagingPanel from "@/components/MessagingPanel";
import PaymentsPanel from "@/components/PaymentsPanel";
import CsvExportButton from "@/components/CsvExportButton";
import { clients, chartData, messages } from "@/lib/data";

export const metadata = {
  title: "Dashboard | VoltCoach Pro",
  description: "Tableau de bord coach: clients, programmes, performances, paiement et messagerie."
};

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <section className="page-head">
        <div className="container">
          <p className="muted">Dashboard utilisateur</p>
          <h1 className="title-lg">Pilotage complet de votre activité coaching</h1>
          <CsvExportButton />
        </div>
      </section>
      <section className="section" style={{ paddingTop: 24 }}>
        <div className="container grid" style={{ gap: 16 }}>
          <ClientTable clients={clients} />
          <div className="dashboard-grid">
            <ProgramEditor />
            <PerformanceChart data={chartData} />
          </div>
          <div className="dashboard-grid">
            <MessagingPanel seedMessages={messages} />
            <PaymentsPanel />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
