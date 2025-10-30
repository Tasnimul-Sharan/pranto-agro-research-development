"use client";
import { useRouter } from "next/router";
import Head from "next/head";
import { RiLoader2Fill } from "react-icons/ri";
import HeroSection from "@/components/HeroSection";
import { servicesDetailsData } from "@/data/serviceDetailsData";
import ServicesDetails from "@/components/ServicesDetails";
import Navbar from "@/components/Navbar";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import nextI18nextConfig from "@/next-i18next.config.cjs";

export default function ServicesDetailsPage() {
  const router = useRouter();
  const { slug } = router.query;

  if (!slug) {
    return (
      <div className="flex flex-col gap-2 justify-center items-center min-h-screen text-secondary">
        <RiLoader2Fill className="animate-spin w-6 h-6" />
        <p className="font-medium text-xl">Loading...</p>
      </div>
    );
  }

  const { serviceDetails } = servicesDetailsData;
  const service = serviceDetails.find((item) => item.slug === slug);

  if (!service) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-secondary font-medium text-xl">
          Service detail not found.
        </p>
      </div>
    );
  }

  // 🔹 SEO Meta Setup for Pranto ARDI
  const meta = {
    title: `${service.services.title} | Pranto Agro Research & Development Initiatives`,
    description:
      service.services.description ||
      `Explore ${service.services.title} — part of Pranto Agro Research & Development Initiatives, a pioneering agro-tourism and agricultural research project in Bangladesh. Experience sustainable farming, fisheries, innovation, and eco-friendly rural tourism on a scenic island in the Meghna River delta.`,
    keywords: `${service.services.title}, Pranto Agro, Pranto ARDI, agro research Bangladesh, sustainable farming, agro-tourism, fisheries, Meghna river, eco-tourism Bangladesh, agricultural innovation, organic farming, farm stay Bangladesh, agricultural education`,
    author: "Pranto Agro Research & Development Initiatives",
    url: `https://www.prantoardi.com/services/${service.slug}`,
    image:
      service.services.image ||
      "https://www.prantoardi.com/assets/services-og.jpg",
  };

  return (
    <div>
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta name="keywords" content={meta.keywords} />
        <meta name="author" content={meta.author} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        {/* Open Graph */}
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={meta.url} />
        <meta property="og:image" content={meta.image} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} />

        {/* Canonical */}
        <link rel="canonical" href={meta.url} />
      </Head>

      {/* <Navbar hasBackground={true} /> */}
      <HeroSection
        hero={{
          title: service.services.title,
          backgroundImage: "/services/services-bg.jpg",
        }}
      />
      <ServicesDetails service={service} />
    </div>
  );
}

// ✅ Static Paths
export async function getStaticPaths() {
  const { serviceDetails } = servicesDetailsData;

  const paths = serviceDetails.map((item) => ({
    params: { slug: item.slug },
  }));

  return {
    paths,
    fallback: true, // SEO-safe fallback
  };
}

// ✅ Localized props
export async function getStaticProps({ locale }) {
  return {
    props: {
      ...(await serverSideTranslations(locale, ["common"], nextI18nextConfig)),
    },
  };
}
