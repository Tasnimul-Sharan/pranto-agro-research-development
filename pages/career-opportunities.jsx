import Head from "next/head";
import CareerPageSection from "@/components/CareerPageSection";
import HeroSection from "@/components/HeroSection";

export default function CareersPage() {
  const meta = {
    title:
      "Career Opportunities | Pranto Agro Research & Development Initiatives",
    description:
      "Explore career opportunities at Pranto Agro Research & Development Initiatives. Join our team and build your career in sustainable agriculture, agro research, aquaculture, farm management, marketing, and agricultural innovation in Bangladesh.",
    keywords:
      "Pranto Agro career, Pranto Agro jobs, agriculture jobs Bangladesh, agro jobs Bangladesh, farming jobs Bangladesh, aquaculture jobs Bangladesh, agricultural research jobs, farm management jobs, agriculture career opportunities, Pranto ARDI career, jobs in Comilla Bangladesh",
    author: "Pranto Agro Research & Development Initiatives",
    url: "https://www.prantoardi.com/career-opportunities",
    image: "https://www.prantoardi.com/career/career-og.jpg",
  };

  return (
    <div className="w-full relative">
      <Head>
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <meta name="keywords" content={meta.keywords} />
        <meta name="author" content={meta.author} />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href={meta.url} />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={meta.url} />
        <meta property="og:image" content={meta.image} />
        <meta
          property="og:site_name"
          content="Pranto Agro Research & Development Initiatives"
        />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={meta.image} />
      </Head>

      {/* <header className="relative overflow-hidden bg-primary px-6 py-10 text-white">
        <img
          src="/hero-section/hero.jpg"
          alt="Career opportunities at Pranto Agro Research & Development Initiatives"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/50" />

        <div className="custom-container relative mx-auto">
          <h1 className="text-3xl font-bold md:text-4xl">
            Career Opportunities
          </h1>

          <p className="mt-3 text-base">
            Pranto Agro Research &amp; Development Initiatives
          </p>
        </div>
      </header> */}
      <HeroSection
        hero={{
          title: "Career Opportunities",
          backgroundImage: "/contact-bg.jpg",
        }}
      />
      <CareerPageSection />
    </div>
  );
}
