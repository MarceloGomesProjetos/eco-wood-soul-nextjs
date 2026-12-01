import type { Metadata } from "next";
import { Manrope, Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-cormorant" });

const siteUrl = "https://eco-wood-soul-nextjs.marcelo-gomes.workers.dev";
const siteTitle = "Eco Wood Soul | Soluções Arquitetônicas";
const siteDescription = "Soluções arquitetônicas em WPC, HPL, decks, fachadas e revestimentos para projetos que conectam natureza, design e tecnologia.";
const socialImage = {
  url: `${siteUrl}/opengraph-image`,
  width: 1200,
  height: 630,
  alt: "Eco Wood Soul — A beleza da madeira. A inteligência da tecnologia.",
};

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  metadataBase: new URL(siteUrl),
  openGraph: {
    title: siteTitle,
    description: "A beleza da madeira. A inteligência da tecnologia.",
    type: "website",
    locale: "pt_BR",
    siteName: "Eco Wood Soul",
    url: siteUrl,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: "A beleza da madeira. A inteligência da tecnologia.",
    images: [socialImage.url],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${manrope.variable} ${inter.variable} ${cormorant.variable}`}>{children}</body>
    </html>
  );
}
