const testimonials = [
  {
    name: "Sarah M.",
    role: "Coach HIIT",
    text: "J'ai doublé mes abonnements en 3 mois grâce à l'automatisation des plans."
  },
  {
    name: "Yanis K.",
    role: "Préparateur physique",
    text: "La messagerie intégrée et les graphiques de progression ont transformé la relation client."
  },
  {
    name: "Lina R.",
    role: "Coach nutrition & fitness",
    text: "Le dashboard est clair, rapide, et mes clients adorent la qualité du suivi."
  }
];

export default function Testimonials() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="title-lg">Témoignages clients</h2>
        <div className="feature-grid" style={{ marginTop: 14 }}>
          {testimonials.map((item) => (
            <article className="glass panel" key={item.name}>
              <p style={{ marginTop: 0 }}>{item.text}</p>
              <p className="muted" style={{ marginBottom: 0 }}>
                {item.name} • {item.role}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
