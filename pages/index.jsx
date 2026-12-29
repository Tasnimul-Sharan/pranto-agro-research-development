import Head from "next/head";
import VisionMission from "@/components/VisionMission";
import EcoCottagesSection from "@/components/EcoCottagesSection";
import LocationAccessibility from "@/components/LocationAccessibility";
import ResearchEducation from "@/components/ResearchEducation";
import EnvironmentSustainability from "@/components/EnvironmentSustainability";
import HowToVisit from "@/components/HowToVisit";
import FutureGoals from "@/components/FutureGoals";
import LandingPage from "@/components/LandingPage";
import ProductsSection from "@/components/ProductsSection";
import Gallery from "@/components/Gallery";
import DocumentaryVideo from "@/components/DocumentaryVideo";
import AgroInnovationVideo from "@/components/AgroInnovationVideo";
import AvailableVegetables from "@/components/AvailableVegetables";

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
    image: "https://www.prantoardi.com/og/og-default.jpg",
  };

  return (
    <div className="min-h-screen font-sans bg-white text-gray-800">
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
        <link rel="canonical" href={meta.url} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://www.prantoardi.com/#organization",
                  name: "Pranto Agro Research & Development Initiatives",
                  alternateName: "Pranto ARDI",
                  url: "https://www.prantoardi.com/",
                  logo: "https://www.prantoardi.com/logo/logo.png",
                  image: meta.image,
                  email: "info@prantoardi.com",
                  telephone: "+8801318252029",
                  sameAs: [
                    "https://www.facebook.com/PrantoAgroRDI/",
                    "https://www.instagram.com/pranto_ardi/",
                    "https://www.youtube.com/@PrantoARDI-BD",
                  ],
                },
                {
                  "@type": "TouristAttraction",
                  "@id": "https://www.prantoardi.com/#attraction",
                  name: "Pranto Agro Research & Development Initiatives",
                  description: meta.description,
                  url: "https://www.prantoardi.com/",
                  image: meta.image,
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "Bhaterchor, Haripur Village, Meghna Upazila",
                    addressLocality: "Comilla",
                    addressCountry: "BD",
                  },
                  geo: {
                    "@type": "GeoCoordinates",
                    latitude: 23.5888,
                    longitude: 90.7695,
                  },
                },
              ],
            }),
          }}
        />
      </Head>

      <LandingPage />
      <AvailableVegetables />
      <DocumentaryVideo />
      <VisionMission />
      <EcoCottagesSection />
      <ProductsSection />
      <AgroInnovationVideo />
      <ResearchEducation />
      <EnvironmentSustainability />
      <Gallery />
      <LocationAccessibility />
      <HowToVisit />
      <FutureGoals />
    </div>
  );
}

