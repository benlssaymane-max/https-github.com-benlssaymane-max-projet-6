export default function DemoVideo() {
  return (
    <section className="section">
      <div className="container">
        <h2 className="title-lg">Démo produit</h2>
        <div className="glass panel" style={{ marginTop: 14 }}>
          <div style={{ position: "relative", paddingTop: "56.25%", borderRadius: 14, overflow: "hidden" }}>
            <iframe
              src="https://www.youtube.com/embed/dQw4w9WgXcQ"
              title="Demo VoltCoach Pro"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
