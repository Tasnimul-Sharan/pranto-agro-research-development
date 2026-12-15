"use client";
import { useRouter } from "next/router";
import Head from "next/head";
import { RiLoader2Fill } from "react-icons/ri";
import HeroSection from "@/components/HeroSection";
import { categoryDetailsData } from "@/data/categoryDetailsData";
import InfrastructureAmenities from "@/components/InfrastructureAmenities";
import CategoriesDetails from "@/components/CategoriesDetails";
export default function CategoryDetailsPage() {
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

  const { categoryDetails } = categoryDetailsData;
  const category = categoryDetails.find((item) => item.slug === slug);

  if (!category) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-secondary font-medium text-xl">
          category detail not found.
        </p>
      </div>
    );
  }

  const meta = {
    title: `${category.categories.title} | Pranto Agro Research & Development Initiatives`,
    description:
      category.categories.description ||
      `Explore ${category.categories.title} — part of Pranto Agro Research & Development Initiatives, a pioneering agro-tourism and agricultural research project in Bangladesh. Experience sustainable farming, fisheries, innovation, and eco-friendly rural tourism on a scenic island in the Meghna River delta.`,
    keywords: `${category.categories.title}, Pranto Agro, Pranto ARDI, agro research Bangladesh, sustainable farming, agro-tourism, fisheries, Meghna river, eco-tourism Bangladesh, agricultural innovation, organic farming, farm stay Bangladesh, agricultural education`,
    author: "Pranto Agro Research & Development Initiatives",
    url: `https://www.prantoardi.com/category/${category.slug}`,
    image: (() => {
      const image = category.categories.image;
      if (!image) return "https://www.prantoardi.com/og/og-default.jpg";
      return image.startsWith("http") ? image : `https://www.prantoardi.com${image}`;
    })(),
  };

  return (
    <div>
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
      </Head>
      <HeroSection
        hero={{
          title: category.categories.title,
          backgroundImage: "/categories/categories-bg.jpg",
        }}
      />
      <CategoriesDetails category={category} />
      {category.slug === "agro-tourism-experience" && (
        <InfrastructureAmenities />
      )}
    </div>
  );
}
