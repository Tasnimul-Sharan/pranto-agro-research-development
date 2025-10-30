import Head from "next/head";
import HeroSection from "@/components/HeroSection";
import VisionMission from "@/components/VisionMission";
import LocationAccessibility from "@/components/LocationAccessibility";
import ResearchEducation from "@/components/ResearchEducation";
import AgroMuseum from "@/components/AgroMuseum";
import InfrastructureAmenities from "@/components/InfrastructureAmenities";
import EnvironmentSustainability from "@/components/EnvironmentSustainability";
import TargetAudience from "@/components/TargetAudience";
import HowToVisit from "@/components/HowToVisit";
import FutureGoals from "@/components/FutureGoals";
import LandingPage from "@/components/LandingPage";
import Services from "@/components/Services";
import ProductsSection from "@/components/ProductsSection";
import Gallery from "@/components/Gallery";
import { serverSideTranslations } from "next-i18next/serverSideTranslations";
import nextI18nextConfig from "@/next-i18next.config.cjs";

export default function HomePage() {
  const meta = {
    title:
      "Pranto Agro Research & Development Initiatives | Sustainable Agro-Tourism Park in Bangladesh",
    description:
      "Welcome to Pranto Agro Research & Development Initiatives — a pioneering agro-tourism park in Bangladesh that combines sustainable farming, aquaculture, research, and rural tourism. Experience nature, innovation, and education on a beautiful island in the Meghna River delta.",
    keywords:
      "Pranto Agro, agro tourism Bangladesh, sustainable farming, agricultural research, aquaculture, Meghna river, eco tourism, farm stay, Bangladesh agriculture innovation, organic farming, agro education, fisheries, eco resort",
    author: "Pranto Agro Research & Development Initiatives",
    url: "https://www.prantoardi.com/",
    image: "https://www.prantoardi.com/assets/home-og.jpg",
  };

  return (
    <div className="min-h-screen font-sans bg-white text-gray-800">
      <Head>
        {/* Basic Meta */}
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta name="keywords" content={meta.keywords} />
        <meta name="author" content={meta.author} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        {/* Open Graph (Facebook, LinkedIn) */}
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

      {/* Main Page Sections */}
      <LandingPage />
      <VisionMission />
      <Services />
      <ProductsSection />
      <LocationAccessibility />
      <ResearchEducation />
      <AgroMuseum />
      <InfrastructureAmenities />
      <EnvironmentSustainability />
      <TargetAudience />
      <HowToVisit />
      <Gallery />
      <FutureGoals />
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
