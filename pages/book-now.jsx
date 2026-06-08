"use client";
import ContactSection from "@/components/ContactSection";
import HeroSection from "@/components/HeroSection";
import Head from "next/head";
import EventMap from "@/components/EventMap";
import Navbar from "@/components/Navbar";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import nextI18nextConfig from "@/next-i18next.config.cjs";
import BookNowSection from "@/components/BookNowSection";
export default function BookNowPage() {
  const meta = {
    title: "Book Now | Pranto Agro Research & Development Initiatives",
    description:
      "Book now for visits, tours, or partnerships with Pranto Agro Research and Development Initiatives. Located in the Meghna River delta, our agro-tourism and research center offers unique experiences in sustainable farming and rural hospitality.",
    keywords:
      "Pranto Agro book now, agro tourism Bangladesh, sustainable farming booking, fisheries Bangladesh, agricultural research Bangladesh, eco-tourism booking, Meghna river island farm booking, Pranto Agro phone, Pranto Agro email, Pranto Agro location",
    author: "Pranto Agro Research & Development Initiatives",
    url: "https://www.prantoagro.com/book-now",
    image: "https://www.prantoagro.com/book-now/book-now-og.jpg",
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
      <HeroSection
        hero={{
          title: "Book Now",
          backgroundImage: "/book-now-bg.jpg",
        }}
      />
      <BookNowSection />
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
