// "use client";
// import Image from "next/image";
// import Link from "next/link";
// import { FaArrowRight, FaRegUser } from "react-icons/fa";
// import { motion } from "framer-motion";
// import { useState } from "react";
// import { blogsData } from "@/data/blogsData";

// export default function BlogPageSection() {
//   const { blogs, readMore } = blogsData;

//   return (
//     <section className="py-20 bg-white relative">
//       <div className="custom-container mx-auto">
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//           {blogs.map((blog) => {
//             const [hovered, setHovered] = useState(false);

//             return (
//               <div
//                 key={blog.id}
//                 className="rounded-lg overflow-hidden group"
//                 onMouseEnter={() => setHovered(true)}
//                 onMouseLeave={() => setHovered(false)}
//               >
//                 <div className="relative w-full h-96 overflow-hidden rounded-t-lg">
//                   <motion.div
//                     animate={{ scale: hovered ? 1.2 : 1 }}
//                     transition={{ duration: 0.6, ease: "easeOut" }}
//                     className="relative w-full h-full"
//                   >
//                     <Image
//                       src={blog.img}
//                       alt={blog.title}
//                       width={1200}
//                       height={800}
//                       className="object-cover w-full h-full"
//                     />
//                   </motion.div>
//                 </div>

//                 <div className="bg-white relative z-0 mx-4 rounded-md px-6 py-6 -mt-10">
//                   <span className="bg-primary/10 text-primary font-semibold px-3 py-1 text-xs uppercase inline-block mb-4">
//                     {blog.date}
//                   </span>

//                   <div className="flex items-center gap-4 text-gray-500 text-xs mb-3">
//                     <span className="flex items-center gap-1">
//                       <FaRegUser className="text-gray-400" />
//                       {blog.author}
//                     </span>
//                   </div>

//                   <h3 className="text-lg font-semibold text-gray-900 mb-4">
//                     {blog.title}
//                   </h3>

//                   <Link
//                     href={`/blogs/${blog.slug}`}
//                     className="relative inline-flex items-center gap-1 text-primary text-sm font-semibold group"
//                   >
//                     {readMore} <FaArrowRight />
//                     <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full" />
//                   </Link>
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }

// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { FaArrowRight, FaRegUser, FaRegCalendarAlt } from "react-icons/fa";
// import { motion } from "framer-motion";
// import { blogsData } from "@/data/blogsData";

// export default function BlogPageSection() {
//   const { blogs, readMore } = blogsData;

//   return (
//     <section className="relative overflow-hidden bg-[#f8faf6] py-20">
//       <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
//       <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-green-200/30 blur-3xl" />

//       <div className="custom-container relative z-10 mx-auto">
//         <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
//           {blogs.map((blog) => (
//             <motion.article
//               key={blog.id}
//               initial={{ opacity: 0, y: 35 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true, amount: 0.2 }}
//               transition={{ duration: 0.6, ease: "easeOut" }}
//               className="group overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_15px_45px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_70px_rgba(0,0,0,0.12)]"
//             >
//               <Link href={`/blogs/${blog.slug}`} className="block">
//                 <div className="relative h-[420px] w-full overflow-hidden">
//                   <Image
//                     src={blog.img}
//                     alt={blog.title}
//                     width={1200}
//                     height={850}
//                     className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
//                   />

//                   <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-80" />

//                   <div className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary shadow-lg backdrop-blur-md">
//                     Pranto Agro
//                   </div>
//                 </div>
//               </Link>

//               <div className="relative z-10 mx-5 -mt-16 rounded-2xl border border-black/5 bg-white p-6 shadow-[0_12px_35px_rgba(0,0,0,0.08)] md:p-7">
//                 <div className="mb-4 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
//                   <span className="flex items-center gap-2">
//                     <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
//                       <FaRegCalendarAlt />
//                     </span>
//                     {blog.date}
//                   </span>

//                   <span className="h-1 w-1 rounded-full bg-gray-300" />

//                   <span className="flex items-center gap-2">
//                     <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
//                       <FaRegUser />
//                     </span>
//                     {blog.author}
//                   </span>
//                 </div>

//                 <Link href={`/blogs/${blog.slug}`}>
//                   <h3 className="mb-4 text-2xl font-bold leading-snug text-gray-950 transition-colors duration-300 group-hover:text-primary">
//                     {blog.title}
//                   </h3>
//                 </Link>

//                 {blog.desc && (
//                   <p className="mb-6 line-clamp-3 text-sm leading-7 text-gray-600">
//                     {blog.desc}
//                   </p>
//                 )}

//                    <Link
//                   href={`/blogs/${blog.slug}`}
//                   className="group/btn relative inline-flex items-center gap-3 overflow-hidden rounded-3xl border border-primary px-6 py-2.5 text-sm font-semibold text-primary transition-all duration-300 hover:text-white"
//                 >
//                   <span className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover/btn:scale-x-100" />

//                   <span className="relative z-10">{readMore}</span>

//                   <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white transition-all duration-300 group-hover/btn:translate-x-1 group-hover/btn:bg-white group-hover/btn:text-primary">
//                     <FaArrowRight className="text-xs" />
//                   </span>
//                 </Link>
//               </div>
//             </motion.article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaRegUser, FaRegCalendarAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import { blogsData } from "@/data/blogsData";

export default function BlogPageSection() {
  const { blogs, readMore } = blogsData;

  return (
    <section className="relative overflow-hidden bg-[#f8faf6] py-20">
      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-green-200/30 blur-3xl" />

      <div className="custom-container relative z-10 mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {blogs.map((blog) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="group"
            >
              <Link
                href={`/blogs/${blog.slug}`}
                className="block overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_15px_45px_rgba(0,0,0,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_70px_rgba(0,0,0,0.12)]"
              >
                <div className="relative h-[420px] w-full overflow-hidden">
                  <Image
                    src={blog.img}
                    alt={blog.title}
                    width={1200}
                    height={850}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent opacity-80" />

                  <div className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary shadow-lg backdrop-blur-md">
                    Pranto Agro
                  </div>
                </div>

                <div className="relative z-10 mx-5 -mt-16 rounded-2xl border border-black/5 bg-white p-6 shadow-[0_12px_35px_rgba(0,0,0,0.08)] md:p-7">
                  <div className="mb-4 flex flex-wrap items-center gap-4 text-xs font-semibold uppercase tracking-wide text-gray-500">
                    <span className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <FaRegCalendarAlt />
                      </span>
                      {blog.date}
                    </span>

                    <span className="h-1 w-1 rounded-full bg-gray-300" />

                    <span className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <FaRegUser />
                      </span>
                      {blog.author}
                    </span>
                  </div>

                  <h3 className="mb-4 text-2xl font-bold leading-snug text-gray-950 transition-colors duration-300 group-hover:text-primary">
                    {blog.title}
                  </h3>

                  {blog.desc && (
                    <p className="mb-6 line-clamp-3 text-sm leading-7 text-gray-600">
                      {blog.desc}
                    </p>
                  )}

                  <span className="group/btn relative inline-flex items-center gap-3 overflow-hidden rounded-3xl border border-primary px-6 py-2.5 text-sm font-semibold text-primary transition-all duration-300 group-hover:text-white">
                    <span className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100" />

                    <span className="relative z-10">{readMore}</span>

                    <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white transition-all duration-300 group-hover:translate-x-1 group-hover:bg-white group-hover:text-primary">
                      <FaArrowRight className="text-xs" />
                    </span>
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
