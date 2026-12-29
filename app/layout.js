import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import NewsCard from "@/components/NewsCard";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const dm = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const metadata = {
  title: {
    default: "SH Infra Projects | Affordable open plots in Hyderabad",
    template: "%s | SH Infra Projects",
  },
  description:
    "SH Infra Projects Pvt. Ltd. develops affordable open plot ventures and DTCP-approved layouts in emerging growth corridors, so every common person can own land.",
  icons: { icon: "/logo.png" },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#fffdf8" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dm.variable}`}>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-orange px-5 py-3 font-medium text-white focus:translate-y-0"
        >
          Skip to main content
        </a>
        <Providers>
          <SmoothScroll />
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <NewsCard />
        </Providers>
      </body>
    </html>
  );
}
