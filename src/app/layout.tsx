import "@fontsource-variable/instrument-sans";
import "./globals.css";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "Bayiki",
  description: "Bayiki builds websites, mobile apps, custom software, UI designs, automations and AI agents around your business needs.Discuss your project with us."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <Providers>
          <SmoothScroll />
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
