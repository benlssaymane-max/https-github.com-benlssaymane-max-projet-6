function scale(value, max, chartHeight) {
  return chartHeight - (value / max) * chartHeight;
}

export default function PerformanceChart({ data }) {
  const width = 640;
  const height = 250;
  const padding = 26;
  const innerW = width - padding * 2;
  const innerH = height - padding * 2;
  const maxProgress = 100;

  const points = data
    .map((d, i) => {
      const x = padding + (i / (data.length - 1)) * innerW;
      const y = padding + scale(d.progres, maxProgress, innerH);
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="glass panel">
      <h3 style={{ marginTop: 0 }}>Suivi des performances</h3>
      <p className="muted">Courbe de progression globale (%).</p>
      <svg viewBox={`0 0 ${width} ${height}`} style={{ width: "100%", height: "auto" }}>
        <defs>
          <linearGradient id="lineGradient" x1="0" x2="1">
            <stop offset="0%" stopColor="#1a6bff" />
            <stop offset="100%" stopColor="#4ea0ff" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width={width} height={height} rx="12" fill="rgba(255,255,255,0.02)" />
        {data.map((point, i) => {
          const x = padding + (i / (data.length - 1)) * innerW;
          const y = padding + scale(point.progres, maxProgress, innerH);
          return (
            <g key={point.week}>
              <circle cx={x} cy={y} r={4} fill="#8ad5ff" />
              <text x={x - 10} y={height - 8} fill="#9fb0cf" fontSize="12">
                {point.week}
              </text>
            </g>
          );
        })}
        <polyline fill="none" stroke="url(#lineGradient)" strokeWidth="3.5" points={points} />
      </svg>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        <span className="muted">Poids: {data[data.length - 1].poids} kg</span>
        <span className="muted">Reps: {data[data.length - 1].reps}</span>
        <span className="muted">Progrès: {data[data.length - 1].progres}%</span>
      </div>
    </div>
  );
}
