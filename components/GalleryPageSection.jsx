"use client";
import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { FiEye } from "react-icons/fi";
import { motion } from "framer-motion";
import { fullGalleryImages, GALLERY_CATEGORIES } from "@/data/galleryData.mjs";

const LightboxModal = dynamic(() => import("./LightboxModal"), { ssr: false });

export default function GalleryPageSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const counts = useMemo(() => {
    const map = { all: fullGalleryImages.length };
    for (const item of fullGalleryImages) {
      map[item.category] = (map[item.category] || 0) + 1;
    }
    return map;
  }, []);

  const visibleImages = useMemo(
    () =>
      activeFilter === "all"
        ? fullGalleryImages
        : fullGalleryImages.filter((item) => item.category === activeFilter),
    [activeFilter],
  );

  const handleImageClick = (idx) => {
    setCurrentIndex(idx);
    setIsOpen(true);
  };

  return (
    <div className="custom-container mx-auto py-16">
      <div
        role="tablist"
        aria-label="Filter gallery photos by category"
        className="mb-10 flex flex-wrap items-center justify-center gap-3"
      >
        {GALLERY_CATEGORIES.map((filter) => {
          const selected = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActiveFilter(filter.id);
                setIsOpen(false);
              }}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                selected
                  ? "bg-primary text-white shadow-md"
                  : "border border-gray-200 bg-white text-gray-700 hover:border-primary hover:text-primary"
              }`}
            >
              <span>{filter.label}</span>
              <span
                className={`rounded-full px-2 py-0.5 text-xs ${
                  selected
                    ? "bg-white/20 text-white"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {counts[filter.id] || 0}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {visibleImages.map((itemData, idx) => {
          const isPortrait = itemData.orientation === "portrait";
          return (
            <motion.div
              key={itemData.img}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className={`relative overflow-hidden rounded-xl group cursor-pointer bg-gray-100 shadow-sm ${
                isPortrait
                  ? "aspect-[4/5] sm:aspect-auto sm:row-span-2 sm:h-full"
                  : "aspect-[16/10]"
              }`}
              onClick={() => handleImageClick(idx)}
            >
              <Image
                src={itemData.img}
                alt={itemData.alt}
                fill
                sizes="(max-width: 639px) 88vw, (max-width: 1535px) 46vw, 700px"
                className="object-cover transition-all transform duration-1000 ease-in group-hover:scale-110"
              />

              {itemData.label && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent p-5">
                  <span className="text-sm sm:text-base font-semibold text-white drop-shadow">
                    {itemData.label}
                  </span>
                </div>
              )}

              <div className="absolute inset-0 flex items-end justify-center p-4">
                <button
                  type="button"
                  className="opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0
                  transition-all duration-500 ease-out bg-primary text-white px-6 py-3.5 rounded-md
                  flex items-center gap-2 shadow-md"
                >
                  <FiEye className="text-lg" />
                  See Photo
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {isOpen && (
        <LightboxModal
          open={isOpen}
          close={() => setIsOpen(false)}
          index={currentIndex}
          slides={visibleImages.map((g) => ({
            src: g.img,
            title: g.label ? `${g.label} — ${g.date}` : `Date: ${g.date}`,
          }))}
        />
      )}
    </div>
  );
}
