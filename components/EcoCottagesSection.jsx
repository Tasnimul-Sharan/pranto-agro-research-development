"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaHome,
  FaBed,
  FaShower,
  FaUtensils,
  FaTree,
  FaArrowRight,
} from "react-icons/fa";
import { FiEye } from "react-icons/fi";
import SectionHeader from "./SectionHeader";
import { cottagePhotos, cottagePhotosById } from "@/data/galleryData.mjs";

const LightboxModal = dynamic(() => import("./LightboxModal"), { ssr: false });

const AMENITIES = [
  {
    icon: FaBed,
    title: "Heritage Alpona Bedrooms",
    desc: "Handcrafted wooden furnishings, cane-inlaid ceilings & red-oxide alpona floors",
  },
  {
    icon: FaShower,
    title: "Modern Glass-Shower Ensuite",
    desc: "Private terracotta-toned washrooms with walk-in shower & warm ambient lighting",
  },
  {
    icon: FaTree,
    title: "Private Garden Verandas",
    desc: "Elevated wrap-around balconies overlooking lush palms, lawns & river waters",
  },
  {
    icon: FaUtensils,
    title: "Farm-to-Table Organic Dining",
    desc: "Freshly harvested island vegetables, fruits & pond fish prepared daily",
  },
];

export default function EcoCottagesSection() {
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const bentoCards = [
    {
      photo: cottagePhotosById.exteriorFront,
      slideIndex: cottagePhotos.indexOf(cottagePhotosById.exteriorFront),
      badge: "New Resort Addition",
      className:
        "aspect-[16/9] lg:aspect-auto lg:col-span-8 lg:h-[320px]",
      sizes: "(max-width: 1023px) 92vw, 62vw",
    },
    {
      photo: cottagePhotosById.washroom,
      slideIndex: cottagePhotos.indexOf(cottagePhotosById.washroom),
      badge: "Private Ensuite",
      className:
        "aspect-[4/5] lg:aspect-auto lg:col-span-4 lg:row-span-2 lg:h-[580px]",
      sizes: "(max-width: 1023px) 92vw, 31vw",
    },
    {
      photo: cottagePhotosById.bedroom1,
      slideIndex: cottagePhotos.indexOf(cottagePhotosById.bedroom1),
      badge: "Bedroom Suite",
      className:
        "aspect-[16/10] lg:aspect-auto lg:col-span-4 lg:h-[240px]",
      sizes: "(max-width: 1023px) 92vw, 31vw",
    },
    {
      photo: cottagePhotosById.exteriorSide,
      slideIndex: cottagePhotos.indexOf(cottagePhotosById.exteriorSide),
      badge: "Waterside View",
      className:
        "aspect-[16/10] lg:aspect-auto lg:col-span-4 lg:h-[240px]",
      sizes: "(max-width: 1023px) 92vw, 31vw",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/50 to-white py-20">
      <div className="custom-container mx-auto">
        <SectionHeader
          icon={<FaHome className="text-2xl text-primary" />}
          subtitle="Resort & Farm Stay"
          title="Our New Heritage Eco-Cottages"
          description="Stay amidst the serenity of the Meghna River delta in thoughtfully crafted twin eco-cottages — where traditional Bengali charm meets modern boutique resort comfort."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {bentoCards.map(({ photo, slideIndex, badge, className, sizes }) => (
            <motion.div
              key={photo.img}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              onClick={() => setLightboxIndex(slideIndex)}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-gray-100 shadow-md ${className}`}
            >
              <Image
                src={photo.img}
                alt={photo.alt}
                fill
                sizes={sizes}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

              <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3.5 py-1 text-xs font-semibold text-primary shadow backdrop-blur-sm">
                {badge}
              </span>

              <div className="absolute inset-x-5 bottom-4 flex items-center justify-between gap-3">
                <h3 className="text-base md:text-lg font-semibold text-white drop-shadow">
                  {photo.label}
                </h3>
                <button
                  type="button"
                  aria-label={`View ${photo.label}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-white/95 px-3.5 py-2 text-xs font-semibold text-primary shadow transition duration-300 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
                >
                  <FiEye className="text-sm" />
                  View
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AMENITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-3.5 rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm transition duration-300 hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="text-lg" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/book-now?type=cottage#booking-form"
            className="inline-flex items-center gap-2.5 rounded-xl bg-primary px-8 py-4 text-base font-semibold text-white shadow-lg shadow-primary/20 transition duration-300 hover:bg-primary/90 hover:shadow-xl"
          >
            Book Your Cottage Stay
            <FaArrowRight className="text-sm" />
          </Link>
          <Link
            href="/category/agro-tourism-experience"
            className="inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-white px-7 py-4 text-base font-semibold text-primary transition duration-300 hover:border-primary hover:bg-primary/5"
          >
            Explore Agro-Tourism Details
          </Link>
        </div>
      </div>

      {lightboxIndex >= 0 && (
        <LightboxModal
          open={lightboxIndex >= 0}
          close={() => setLightboxIndex(-1)}
          index={lightboxIndex}
          slides={cottagePhotos.map((p) => ({
            src: p.img,
            title: `${p.label} — ${p.date}`,
          }))}
        />
      )}
    </section>
  );
}
