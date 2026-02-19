import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VelorStack | Soluções Digitais",
  description:
    "Desenvolvimento de sistemas, sites e automações sob medida. Performance, escalabilidade e entrega profissional.",
  openGraph: {
    title: "VelorStack | Soluções Digitais",
    description:
      "Sistemas, sites e automações que fazem sua empresa ganhar tempo e vender mais.",
    type: "website",
  },
  metadataBase: new URL("https://velorstack.com"), // troque depois
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}