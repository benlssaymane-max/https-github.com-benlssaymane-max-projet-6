export default function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
        <span>© {new Date().getFullYear()} VoltCoach Pro</span>
        <span className="muted">Construit avec Next.js, React et Framer Motion</span>
      </div>
    </footer>
  );
}
