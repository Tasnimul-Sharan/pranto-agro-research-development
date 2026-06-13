"use client";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaRegUser } from "react-icons/fa";
import { motion } from "framer-motion";
import { useState } from "react";
import { blogsData } from "@/data/blogsData";

export default function BlogPageSection() {
  const { blogs, readMore } = blogsData;

  return (
    <section className="py-20 bg-white relative">
      <div className="custom-container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogs.map((blog) => {
            const [hovered, setHovered] = useState(false);

            return (
              <div
                key={blog.id}
                className="rounded-lg overflow-hidden group"
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
              >
                <div className="relative w-full h-96 overflow-hidden rounded-t-lg">
                  <motion.div
                    animate={{ scale: hovered ? 1.2 : 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={blog.img}
                      alt={blog.title}
                      width={1200}
                      height={800}
                      className="object-cover w-full h-full"
                    />
                  </motion.div>
                </div>

                <div className="bg-white relative z-0 mx-4 rounded-md px-6 py-6 -mt-10">
                  <span className="bg-primary/10 text-primary font-semibold px-3 py-1 text-xs uppercase inline-block mb-4">
                    {blog.date}
                  </span>

                  <div className="flex items-center gap-4 text-gray-500 text-xs mb-3">
                    <span className="flex items-center gap-1">
                      <FaRegUser className="text-gray-400" />
                      {blog.author}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    {blog.title}
                  </h3>

                  <Link
                    href={`/blogs/${blog.slug}`}
                    className="relative inline-flex items-center gap-1 text-primary text-sm font-semibold group"
                  >
                    {readMore} <FaArrowRight />
                    <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
