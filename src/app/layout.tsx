import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { StandModal } from "@/components/StandModal";
import { Toaster } from "@/components/Toaster";
import { seedSite as site } from "@/data/site";
import { ProductModal } from "@/components/ProductModal";
import { CatalogHydrator } from "@/components/CatalogHydrator";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} Jember · ${site.alias}`,
    template: `%s · ${site.name} Jember`,
  },
  description: site.description,
  keywords: [
    "Food Terrace Jember",
    "Pujasera Mastrip",
    "kuliner Jember",
    "tempat makan Jember",
    "delivery makanan Jember",
    "Jl. Mastrip Jember",
  ],
  openGraph: {
    title: `${site.name} Jember`,
    description: site.description,
    locale: "id_ID",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f25c14",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${jakarta.variable} ${fraunces.variable}`}>
      <body className="min-h-screen overflow-x-hidden">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
        <StandModal />
        <ProductModal />
        <Toaster />
        <CatalogHydrator />
      </body>
    </html>
  );
}
