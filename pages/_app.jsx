import "../styles/index.css";
import { useLenis } from "../Hooks/useLenis";
import Layout from "@/components/Layout";
import { appWithTranslation } from "next-i18next";
import { Analytics } from "@vercel/analytics/next";

function MyApp({ Component, pageProps }) {
  useLenis();
  return (
    <>
      <Layout>
        <Component {...pageProps} />
      </Layout>
      <Analytics />
    </>
  );
}

export default appWithTranslation(MyApp);
