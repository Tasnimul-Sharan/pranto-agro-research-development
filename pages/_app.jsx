import "../styles/index.css";
import { useLenis } from "../Hooks/useLenis";
import Layout from "@/components/Layout";
import { appWithTranslation } from "next-i18next";
import { Analytics } from "@vercel/analytics/react";

function MyApp({ Component, pageProps }) {
  useLenis(!Component.adminPage);
  if (Component.adminPage) return <Component {...pageProps} />;
  return (
    <Layout>
      <Component {...pageProps} />
      <Analytics />
    </Layout>
  );
}

export default appWithTranslation(MyApp);
