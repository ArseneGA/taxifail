import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/shared/components/Navbar";
import Footer from "@/shared/components/Footer";

export const metadata: Metadata = {
  title: "Taxifail — Cabinet mondial des taxidermies ratées",
  description:
    "Adopte ou abandonne les taxidermies les plus ratées du monde entier. Explore l'atlas mondial et constitue ta collection personnelle.",
  openGraph: {
    title: "Taxifail",
    description: "Le cabinet de curiosités des animaux empaillés de travers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="h-full">
      <body className="min-h-full flex flex-col bg-[var(--parchment)] text-[var(--ink)]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
