// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { AiOutlineTag } from "react-icons/ai";
// import { FaQuoteLeft, FaRegCheckCircle, FaReply } from "react-icons/fa";

// export default function BlogDetails({ blogsData }) {
//   const { blogPost, socialIcons } = blogsData;

//   return (
//     <div className="max-w-6xl mx-auto md:px-0 px-6 space-y-8 py-20">
//       <Image
//         src={blogPost.image}
//         alt={blogPost.title}
//         width={1200}
//         height={1200}
//         className="rounded-xl w-full h-1/2 object-cover"
//       />

//       <div className="text-sm text-gray-500">
//         <span className="text-primary font-medium">Written by:</span>{" "}
//         {blogPost.author}
//         <span className="mx-3">|</span>
//         {blogPost.date}
//       </div>

//       <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
//         {blogPost.title}
//       </h1>

//       <p className="text-gray-700">{blogPost.description}</p>

//       <div className="space-y-2 text-textSecondary text-base font-medium">
//         {blogPost.checklist.map((item, idx) => (
//           <div key={idx} className="flex items-center space-x-2">
//             <FaRegCheckCircle className="text-primary" />
//             <span>{item}</span>
//           </div>
//         ))}
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//         {blogPost.subImages.map((img, i) => (
//           <Image
//             key={i}
//             src={img}
//             alt={`sub-img-${i}`}
//             width={1200}
//             height={1200}
//             className="rounded-lg w-full h-full object-cover"
//           />
//         ))}
//       </div>

//       <blockquote className="bg-primary/10 text-gray-800 p-6 rounded-lg relative border-l-4 border-primary">
//         <FaQuoteLeft className="text-primary text-2xl absolute -top-4 -left-4" />
//         <p className="text-md italic">{blogPost.quote}</p>
//       </blockquote>

//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-textSecondary border-t pt-4 gap-4">
//         <div className="flex items-center flex-wrap gap-2">
//           <AiOutlineTag className="text-primary text-xl" />
//           {blogPost.postTags.map((tag, i) => (
//             <p
//               // key={i}
//               // href="#"
//               className="bg-primary/80 text-white px-3 py-1 rounded-md text-sm transition transform duration-500"
//             >
//               {tag}
//             </p>
//           ))}
//         </div>

//         {/* <div className="flex items-center gap-2 flex-wrap">
//           <span className="text-base text-textPrimary">Share Now</span>
//           <div className="flex items-center gap-2">
//             {blogsData.socialIcons.map(({ icon: Icon, link }, index) => (
//               <a
//                 key={index}
//                 href={link}
//                 rel="noopener noreferrer"
//                 aria-label="Social Link"
//                 className="w-8 h-8 flex items-center justify-center border border-textSecondary text-textSecondary p-2 rounded-full hover:bg-primaryStart hover:text-textWhite hover:border-transparent cursor-pointer transition duration-500"
//               >
//                 <Icon className="w-4 h-4" />
//               </a>
//             ))}
//           </div>
//         </div> */}

//         {/* <div className="flex items-center gap-2 flex-wrap">
//           <span className="text-base text-textPrimary">Share Now:</span>
//           <div className="flex items-center gap-2">
//             {socialIcons.map(({ icon: Icon, link }, index) => (
//               <a
//                 key={index}
//                 href={link(currentUrl, blogPost.title)}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="w-8 h-8 flex items-center justify-center border border-textSecondary text-textSecondary p-2 rounded-full hover:bg-primary hover:text-white transition"
//               >
//                 <Icon className="w-4 h-4" />
//               </a>
//             ))}
//           </div>
//         </div> */}

//         <div className="flex items-center gap-2 flex-wrap">
//           <span className="text-base text-textPrimary">Share Now</span>
//           <div className="flex items-center gap-2">
//             {blogsData.socialIcons.map(({ icon: Icon, link }, index) => {
//               const currentUrl = `https://www.prantoardi.com/blogs/${blogsData.slug}`;
//               return (
//                 <a
//                   key={index}
//                   href={link(currentUrl, blogsData.blogPost.title)} // ✅ ekhane title pathachhi
//                   target="_blank"
//                   rel="noopener noreferrer"
//                   aria-label="Share Link"
//                   className="w-8 h-8 flex items-center justify-center border border-textSecondary text-textSecondary p-2 rounded-full hover:bg-primary hover:text-white transition-all transform duration-500"
//                 >
//                   <Icon className="w-4 h-4" />
//                 </a>
//               );
//             })}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AiOutlineTag } from "react-icons/ai";
import {
  FaArrowLeft,
  FaQuoteLeft,
  FaRegCheckCircle,
  FaRegUser,
  FaRegCalendarAlt,
  FaShareAlt,
} from "react-icons/fa";

export default function BlogDetails({ blogsData }) {
  const { blogPost, socialIcons, slug } = blogsData;
  const [currentUrl, setCurrentUrl] = useState("");

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const fallbackUrl = `https://www.prantoardi.com/blogs/${slug}`;

  return (
    <section className="relative bg-[#f8faf6] py-20">
      <div className="pointer-events-none absolute left-0 top-0 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-green-200/30 blur-3xl" />

      <div className="custom-container relative z-10 mx-auto">
        <div className="mx-auto max-w-[1300px]">
          <Link
            href="/blogs"
            className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white px-5 py-2.5 text-sm font-semibold text-primary shadow-sm transition-all duration-300 hover:bg-primary hover:text-white"
          >
            <FaArrowLeft className="text-xs" />
            Back to Blogs
          </Link>

          <article className="overflow-visible rounded-[32px] border border-black/5 bg-white shadow-[0_25px_80px_rgba(0,0,0,0.08)]">
            <div className="relative h-[360px] w-full overflow-hidden rounded-t-[32px] md:h-[560px]">
              <Image
                src={blogPost.image}
                alt={blogPost.title}
                fill
                priority
                sizes="100vw"
                className="object-cover w-full h-full transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                <div className="mb-5 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wide text-white/90">
                  <span className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur-md">
                    <FaRegCalendarAlt />
                    {blogPost.date}
                  </span>

                  <span className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 backdrop-blur-md">
                    <FaRegUser />
                    {blogPost.author}
                  </span>
                </div>

                <h1 className="max-w-4xl text-3xl font-bold leading-tight text-white md:text-5xl">
                  {blogPost.title}
                </h1>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-10 p-6 md:p-10 lg:grid-cols-[1fr_320px]">
              <div>
                <p className="mb-8 text-lg leading-9 text-gray-700">
                  {blogPost.description}
                </p>

                {blogPost.checklist?.length > 0 && (
                  <div className="mb-10 rounded-3xl border border-primary/10 bg-primary/5 p-6">
                    <h2 className="mb-5 text-xl font-bold text-gray-950">
                      Key Highlights
                    </h2>

                    <div className="space-y-4">
                      {blogPost.checklist.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 text-gray-700"
                        >
                          <span className="mt-1 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-white">
                            <FaRegCheckCircle className="text-xs" />
                          </span>
                          <span className="leading-7">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {blogPost.contentSections?.map((section, index) => (
                  <div key={index} className="mb-10">
                    <h2 className="mb-4 text-2xl font-bold text-gray-950 md:text-3xl">
                      {section.heading}
                    </h2>

                    <div className="space-y-5">
                      {section.paragraphs?.map((paragraph, i) => (
                        <p
                          key={i}
                          className="text-base leading-8 text-gray-700 md:text-lg"
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}

                {blogPost.subImages?.length > 0 && (
                  <div className="mb-10 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {blogPost.subImages.map((img, i) => (
                      <div
                        key={i}
                        className="relative h-[260px] overflow-hidden rounded-3xl md:h-[340px]"
                      >
                        <Image
                          src={img}
                          alt={`${blogPost.title} image ${i + 1}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 hover:scale-110"
                        />
                      </div>
                    ))}
                  </div>
                )}

                {blogPost.quote && (
                  <blockquote className="relative overflow-hidden rounded-3xl border-l-4 border-primary bg-primary/10 p-8">
                    <FaQuoteLeft className="mb-4 text-3xl text-primary" />
                    <p className="text-xl font-medium italic leading-9 text-gray-800">
                      {blogPost.quote}
                    </p>
                  </blockquote>
                )}
              </div>

              <aside className="space-y-6 lg:sticky lg:top-28 lg:h-fit lg:self-start">
                <div className="rounded-3xl border border-black/5 bg-[#f8faf6] p-6 shadow-sm">
                  <div className="mb-4 flex items-center gap-2">
                    <AiOutlineTag className="text-2xl text-primary" />
                    <h3 className="text-lg font-bold text-gray-950">Tags</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {blogPost.postTags?.map((tag, i) => (
                      <span
                        key={i}
                        className="rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl border border-black/5 bg-[#f8faf6] p-6 shadow-sm">
                  <div className="mb-4 flex items-center gap-2">
                    <FaShareAlt className="text-primary" />
                    <h3 className="text-lg font-bold text-gray-950">
                      Share This Blog
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {socialIcons?.map(({ icon: Icon, link }, index) => (
                      <a
                        key={index}
                        href={link(currentUrl || fallbackUrl, blogPost.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Share Link"
                        className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/20 bg-white text-primary transition-all duration-300 hover:-translate-y-1 hover:bg-primary hover:text-white hover:shadow-lg"
                      >
                        <Icon className="text-base" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl bg-primary p-6 text-white shadow-[0_18px_45px_rgba(0,0,0,0.12)]">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                    Pranto Agro
                  </p>
                  <h3 className="mb-3 text-xl font-bold leading-snug">
                    Explore sustainable farming, research, and agro-tourism.
                  </h3>
                  <Link
                    href="/contact-us"
                    className="mt-3 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-primary transition-all duration-300 hover:bg-white/90"
                  >
                    Contact Us
                  </Link>
                </div>
              </aside>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}