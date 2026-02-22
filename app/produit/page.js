import Navbar from "@/components/Navbar";
import DemoVideo from "@/components/DemoVideo";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Produit | VoltCoach Pro",
  description: "Découvrez la démo, les témoignages et les plans d'abonnement VoltCoach Pro."
};

export default function ProductPage() {
  return (
    <>
      <Navbar />
      <section className="page-head">
        <div className="container">
          <p className="muted">Page produit / service</p>
          <h1 className="title-lg">Le SaaS premium pour coachs qui veulent scaler.</h1>
          <Link href="/auth" className="btn btn-primary" style={{ marginTop: 8 }}>
            S'inscrire
          </Link>
        </div>
      </section>
      <DemoVideo />
      <Testimonials />
      <Pricing />
      <Footer />
    </>
  );
}
