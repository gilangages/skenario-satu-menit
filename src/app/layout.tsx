import type { Metadata } from "next";
import { Inter, Orbitron } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Skenario Satu Menit — Simulasi Kesiapsiagaan Bencana AI",
  description:
    "Latih insting bertahan hidupmu dalam 60 detik! Game simulasi kesiapsiagaan bencana berbasis AI yang membantu masyarakat Indonesia siap menghadapi bencana alam.",
  keywords: [
    "kesiapsiagaan bencana",
    "simulasi bencana",
    "AI",
    "Indonesia",
    "gempa bumi",
    "banjir",
    "IDCamp",
  ],
  openGraph: {
    title: "Skenario Satu Menit — Simulasi Kesiapsiagaan Bencana AI",
    description:
      "Latih insting bertahan hidupmu dalam 60 detik dengan simulasi bencana berbasis AI!",
    type: "website",
    locale: "id_ID",
  },
  other: {
    "dicoding:email": "gilangabdian21@gmail.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} ${orbitron.variable}`}>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
