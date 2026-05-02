import HeroSection from "@/components/HeroSection";
import Head from "next/head";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import nextI18nextConfig from "@/next-i18next.config.cjs";
import ProductsPageSection from "@/components/ProductsPageSection";
import PreOrderSection from "@/components/PreOrderSection";

export default function ProductsPage() {
  const meta = {
    title: "Products | Pranto Agro Research & Development Initiatives",
    description:
      "Discover Pranto Agro’s premium agricultural products including high-value crops, organic produce, aquaculture, greenhouse vegetables, and more — grown sustainably on our Meghna River island in Comilla, Bangladesh.",
    keywords:
      "Pranto Agro products, organic farming Bangladesh, aquaculture, greenhouse crops, sustainable agriculture, high-value crops, eco-friendly produce, Meghna river island farming, agricultural innovation Bangladesh, agro products",
    author: "Pranto Agro Research & Development Initiatives",
    url: "https://www.prantoardi.com/products",
    image: "https://www.prantoardi.com/products/products-og.jpg",
  };

  return (
    <div className="w-full relative">
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta name="keywords" content={meta.keywords} />
        <meta name="author" content={meta.author} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={meta.url} />
        <meta property="og:image" content={meta.image} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} />
      </Head>

      {/* <Navbar hasBackground={true} /> */}
      <HeroSection
        hero={{
          title: "Our Products",
          backgroundImage: "/products/products-bg.jpg",
        }}
      />
      <ProductsPageSection />
      <PreOrderSection />
    </div>
  );
}

export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"], nextI18nextConfig)),
    },
  };
}
