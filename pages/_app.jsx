import "../styles/index.css";
import { Poppins, Playfair_Display } from "next/font/google";
import { useLenis } from "../Hooks/useLenis";
import Layout from "@/components/Layout";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
  variable: "--font-poppins",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-playfair",
});

const fontClasses = `${poppins.variable} ${playfair.variable} font-poppins-root`;

export default function MyApp({ Component, pageProps }) {
  useLenis(!Component.adminPage);
  if (Component.adminPage) {
    return (
      <div className={fontClasses}>
        <Component {...pageProps} />
      </div>
    );
  }
  return (
    <div className={fontClasses}>
      <Layout>
        <Component {...pageProps} />
        <Analytics />
        <SpeedInsights />
      </Layout>
    </div>
  );
}
