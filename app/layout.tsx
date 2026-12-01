import type { Metadata } from "next";
import { Manrope, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-cormorant" });

export const metadata: Metadata = {
  title: "Eco Wood Soul | Soluções Arquitetônicas",
  description: "Soluções arquitetônicas em WPC, HPL, decks, fachadas e revestimentos para projetos que conectam natureza, design e tecnologia.",
  metadataBase: new URL("https://ecowoodsoul.com.br"),
  openGraph: {
    title: "Eco Wood Soul | Soluções Arquitetônicas",
    description: "A beleza da madeira. A inteligência da tecnologia.",
    type: "website",
    locale: "pt_BR"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${manrope.variable} ${inter.variable} ${cormorant.variable}`}>{children}</body>
    </html>
  );
}
