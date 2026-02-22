import "./globals.css";

export const metadata = {
  title: "VoltCoach Pro | SaaS pour coachs fitness",
  description:
    "Gérez clients, programmes, paiements et performances dans un SaaS premium pour coachs fitness.",
  keywords: [
    "SaaS coach fitness",
    "dashboard coach sportif",
    "suivi clients fitness",
    "programmes fitness automatiques"
  ],
  openGraph: {
    title: "VoltCoach Pro",
    description: "La plateforme premium pour digitaliser votre coaching fitness.",
    type: "website"
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
