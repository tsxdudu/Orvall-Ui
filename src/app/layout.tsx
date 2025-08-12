import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Orvall - Tecnologia Meteorológica Avançada",
  description: "Soluções inovadoras em monitoramento meteorológico e análise de dados climáticos para decisões inteligentes e sustentáveis.",
  keywords: "meteorologia, monitoramento climático, previsão do tempo, IoT, sustentabilidade, tecnologia",
  authors: [{ name: "Orvall" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
