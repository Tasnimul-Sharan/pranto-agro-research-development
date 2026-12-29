"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiEye } from "react-icons/fi";
import { FaSeedling } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import Link from "next/link";

const LightboxModal = dynamic(() => import("./LightboxModal"), { ssr: false });

export default function Gallery() {
  const gallery = [
    { img: "/gallery/gallery1.jpg", date: "01 Jan 2026", alt: "Pranto Agro scenic farm landscape" },
    { img: "/gallery/gallery2.jpg", date: "03 Jan 2026", alt: "Pranto Agro riverside agro-tourism park" },
    { img: "/gallery/gallery3.jpg", date: "05 Jan 2026", alt: "Sustainable crop cultivation at Pranto Agro" },
    { img: "/gallery/gallery4.jpg", date: "07 Jan 2026", alt: "Greenhouse and high-value farming field" },
    { img: "/gallery/gallery5.jpg", date: "09 Jan 2026", alt: "Aquaculture and fisheries pond at Pranto Agro" },
    { img: "/gallery/gallery6.jpg", date: "11 Jan 2026", alt: "Eco-resort walkways and nature trails" },
    { img: "/gallery/gallery8.jpg", date: "15 Jan 2026", alt: "Organic harvest and research plot" },
    { img: "/gallery/gallery9.jpg", date: "17 Jan 2026", alt: "Visitors exploring Pranto Agro island campus" },
    { img: "/categories/features/farming2.jpg", date: "14 Feb 2026", alt: "Controlled environment farming at Pranto Agro" },
    { img: "/categories/features/farming3.jpg", date: "16 Feb 2026", alt: "High-value fruit and vegetable cultivation" },
    { img: "/categories/features/tour5.jpg", date: "20 Feb 2026", alt: "Agro-tourism outdoor guest experience" },
    { img: "/categories/features/tour6.jpg", date: "22 Feb 2026", alt: "Nature recreation and riverside retreat at Pranto Agro" },
  ];

  const subtitle = "Our Works";
  const title = "Explore Our Gallery";

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleImageClick = (idx) => {
    setCurrentIndex(idx);
    setIsOpen(true);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <div className="custom-container mx-auto py-16">
      <SectionHeader
        icon={<FaSeedling className="text-3xl text-green-600" />}
        subtitle={subtitle}
        title={title}
        description="A curated collection of moments capturing the essence and beauty of our agricultural projects and initiatives."
      />

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {gallery.map((itemData, idx) => (
          <motion.div
            key={itemData.img}
            variants={item}
            className="relative overflow-hidden rounded-md group cursor-pointer"
            onClick={() => handleImageClick(idx)}
          >
            <Image
              src={itemData.img}
              alt={itemData.alt}
              width={1200}
              height={1200}
              sizes="(max-width: 767px) 88vw, (max-width: 1023px) 45vw, (max-width: 1535px) 30vw, 450px"
              className="w-full h-full object-cover transition-all transform duration-1000 ease-in group-hover:scale-125"
            />

            <div className="absolute inset-0 flex items-end justify-center p-4">
              <button
                type="button"
                className="opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0
                transition-all duration-500 ease-out bg-primary text-white px-6 py-4 rounded-md
                flex items-center gap-2"
              >
                <FiEye className="text-lg" />
                View Photo
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
      <div className="text-center mt-12">
        <Link
          href="/gallery"
          className="inline-block bg-primary hover:bg-primary/80 text-white px-8 py-4 rounded-md text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
        >
          See All Gallery
        </Link>
      </div>

      {isOpen && (
        <LightboxModal
          open={isOpen}
          close={() => setIsOpen(false)}
          index={currentIndex}
          slides={gallery.map((g) => ({
            src: g.img,
            title: `Date: ${g.date}`,
          }))}
        />
      )}
    </div>
  );
}
