import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "39€",
    desc: "Pour coachs solo en lancement",
    items: ["Jusqu'à 30 clients", "Programmes automatiques", "Export CSV"]
  },
  {
    name: "Pro",
    price: "99€",
    desc: "Pour coachs en croissance",
    items: ["Clients illimités", "Messagerie intégrée", "Paiement Stripe/PayPal"]
  },
  {
    name: "Elite",
    price: "199€",
    desc: "Pour équipes et studios",
    items: ["Multi-coachs", "Dashboard admin", "Support prioritaire"]
  }
];

export default function Pricing() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="title-lg">Pricing mensuel</h2>
        <div className="pricing-grid" style={{ marginTop: 14 }}>
          {plans.map((plan, idx) => (
            <article key={plan.name} className="glass price-card" style={idx === 1 ? { borderColor: "rgba(78,160,255,.55)" } : {}}>
              <h3 style={{ marginTop: 0 }}>{plan.name}</h3>
              <p className="price-tag">{plan.price}/mois</p>
              <p className="muted">{plan.desc}</p>
              <ul style={{ paddingLeft: 18, lineHeight: 1.8 }}>
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link href="/auth" className="btn btn-primary" style={{ marginTop: 10 }}>
                S'inscrire
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
