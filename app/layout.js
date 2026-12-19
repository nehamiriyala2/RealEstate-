import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const dm = DM_Sans({ subsets: ["latin"], variable: "--font-dm", display: "swap" });

export const metadata = {
  title: {
    default: "SH Infra Projects | Affordable open plots in Hyderabad",
    template: "%s | SH Infra Projects",
  },
  description:
    "SH Infra Projects Pvt. Ltd. develops affordable open plot ventures and DTCP-approved layouts in emerging growth corridors, so every common person can own land.",
  icons: { icon: "/logo.png" },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#1f3a2b" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dm.variable}`}>
      <body>
        <a
          href="#main"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-gold px-5 py-3 font-medium text-forest-deep focus:translate-y-0"
        >
          Skip to main content
        </a>
        <Providers>
          <SmoothScroll />
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
