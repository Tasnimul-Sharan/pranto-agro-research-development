import "../styles/index.css";
import { useLenis } from "../Hooks/useLenis";
import Layout from "@/components/Layout";
import { Analytics } from "@vercel/analytics/react";

export default function MyApp({ Component, pageProps }) {
  useLenis(!Component.adminPage);
  if (Component.adminPage) return <Component {...pageProps} />;
  return (
    <Layout>
      <Component {...pageProps} />
      <Analytics />
    </Layout>
  );
}
