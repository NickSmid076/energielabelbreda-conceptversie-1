import type { Metadata } from "next";
import { Source_Serif_4, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { StickyCtaBar } from "@/components/layout/sticky-cta-bar";
import { JsonLd } from "@/components/seo/json-ld";
import { buildLocalBusinessSchema } from "@/lib/seo/structured-data/local-business";
import { company } from "@/data/company";
import { CartProvider } from "@/components/webshop/cart-context";
import { CartDrawer } from "@/components/webshop/cart-drawer";

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Energielabel Breda | Energielabel & bouwkundige keuring aanvragen",
    template: "%s | Energielabel Breda",
  },
  description:
    "Vraag snel en betrouwbaar uw energielabel of bouwkundige keuring aan in Breda en omstreken. Erkende adviseurs, vaste prijzen, levering binnen 24 uur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="nl"
      suppressHydrationWarning
      className={`${sourceSerif.variable} ${sourceSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <JsonLd data={[buildLocalBusinessSchema(company)]} />
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <StickyCtaBar />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
