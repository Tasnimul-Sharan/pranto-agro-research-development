"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiEye } from "react-icons/fi";
import { FaSeedling } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import Link from "next/link";
import { homepageGalleryImages } from "@/data/galleryData.mjs";

const LightboxModal = dynamic(() => import("./LightboxModal"), { ssr: false });

export default function Gallery() {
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
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="custom-container mx-auto py-16">
      <SectionHeader
        icon={<FaSeedling className="text-3xl text-green-600" />}
        subtitle="Our Works"
        title="Explore Our Gallery"
        description="A curated collection of moments capturing our heritage eco-cottages, sustainable farming, and riverside agro-tourism initiatives."
      />

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        {homepageGalleryImages.map((itemData, idx) => (
          <motion.div
            key={itemData.img}
            variants={item}
            className="relative aspect-[4/3] overflow-hidden rounded-md group cursor-pointer bg-gray-100"
            onClick={() => handleImageClick(idx)}
          >
            <Image
              src={itemData.img}
              alt={itemData.alt}
              fill
              sizes="(max-width: 767px) 88vw, (max-width: 1023px) 45vw, (max-width: 1535px) 30vw, 450px"
              className="object-cover transition-all transform duration-1000 ease-in group-hover:scale-125"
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
          slides={homepageGalleryImages.map((g) => ({
            src: g.img,
            title: g.label ? `${g.label} — ${g.date}` : `Date: ${g.date}`,
          }))}
        />
      )}
    </div>
  );
}
