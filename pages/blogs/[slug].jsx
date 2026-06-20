import Head from "next/head";
import { useRouter } from "next/router";
import { RiLoader2Fill } from "react-icons/ri";

import HeroSection from "@/components/HeroSection";
import BlogDetails from "@/components/BlogDetails";
import { blogDetailsData } from "@/data/blogDetailsData";

const SITE_URL = "https://www.prantoardi.com";
const SITE_NAME = "Pranto ARDI";
const BLOG_BASE_PATH = "/blogs";
const DEFAULT_OG_IMAGE = "/blogs/blogs-og.jpg";
const DEFAULT_HERO_IMAGE = "/blogs/blog-hero.jpg";

const createAbsoluteUrl = (path = "") => {
  if (!path) return `${SITE_URL}${DEFAULT_OG_IMAGE}`;
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
};

const safeJsonLd = (schema) => {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
};

export default function BlogDetailsDataPage() {
  const router = useRouter();
  const { slug } = router.query;

  const currentSlug = Array.isArray(slug) ? slug[0] : slug;

  if (!currentSlug) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-2 text-secondary">
        <RiLoader2Fill className="h-6 w-6 animate-spin" />
        <p className="text-xl font-medium">Loading...</p>
      </div>
    );
  }

  const blog = blogDetailsData.blogDetails.find(
    (item) => item.slug === currentSlug,
  );

  if (!blog) {
    return (
      <>
        <Head>
          <title>Blog Not Found | {SITE_NAME}</title>
          <meta
            name="description"
            content="The requested Pranto ARDI blog article could not be found."
          />
          <meta name="robots" content="noindex, nofollow" />
        </Head>

        <div className="flex min-h-screen items-center justify-center">
          <p className="text-xl font-medium text-secondary">
            Blog detail not found.
          </p>
        </div>
      </>
    );
  }

  const post = blog.blogPost;

  const pageTitle = `${post.title} | ${SITE_NAME}`;

  const pageDescription =
    post.description ||
    `Read "${post.title}" from Pranto ARDI — insights on agro-tourism, sustainable agriculture, fisheries, farm stay experiences, research, and rural development in Bangladesh.`;

  const pageUrl = `${SITE_URL}${BLOG_BASE_PATH}/${blog.slug}`;
  const imageUrl = createAbsoluteUrl(post.image || DEFAULT_OG_IMAGE);

  const postTags = post.postTags || [];

  const keywords = [
    ...postTags,
    "Pranto ARDI",
    "Pranto Agro",
    "Pranto Agro Research and Development Initiatives",
    "Agro Tourism Bangladesh",
    "Agro-Tourism Park",
    "Sustainable Agriculture",
    "Farm Stay Bangladesh",
    "Eco Tourism Bangladesh",
    "Fisheries",
    "Aquaculture",
    "High-Value Farming",
    "Greenhouse Farming",
    "Agro Museum Bangladesh",
    "Meghna River",
    "Comilla",
  ].join(", ");

  const authorName = post.author || SITE_NAME;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: pageDescription,
    image: imageUrl,
    url: pageUrl,
    keywords,
    author: {
      "@type": "Organization",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blogs",
        item: `${SITE_URL}${BLOG_BASE_PATH}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: pageUrl,
      },
    ],
  };

  return (
    <>
      <Head>
        <title>{pageTitle}</title>

        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={keywords} />
        <meta name="author" content={authorName} />
        <meta name="robots" content="index, follow" />

        <link rel="canonical" href={pageUrl} />

        <meta property="og:site_name" content={SITE_NAME} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={imageUrl} />
        <meta property="og:image:alt" content={post.title} />
        <meta property="og:locale" content="en_US" />

        {postTags.map((tag) => (
          <meta key={tag} property="article:tag" content={tag} />
        ))}

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={imageUrl} />
        <meta name="twitter:image:alt" content={post.title} />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(articleSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd(breadcrumbSchema),
          }}
        />
      </Head>

      <HeroSection
        hero={{
          title: post.title,
          backgroundImage: DEFAULT_HERO_IMAGE,
        }}
      />

      <BlogDetails blogsData={blog} />
    </>
  );
}
