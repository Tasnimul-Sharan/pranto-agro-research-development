"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { FaCheckCircle, FaHome, FaArrowRight } from "react-icons/fa";
import { FiEye } from "react-icons/fi";

const LightboxModal = dynamic(() => import("./LightboxModal"), { ssr: false });

export default function CategoriesDetails({ category }) {
  const {
    image,
    description,
    checklist,
    quote,
    subImages,
    title,
    sections,
    featuredShowcase,
  } = category.categories;

  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const showcasePhotos = featuredShowcase?.photos || [];
  const normalizedSubImages = (subImages || []).map((entry, idx) =>
    typeof entry === "string"
      ? {
          img: entry,
          alt: `${title} image ${idx + 1}`,
          title: `${title} — Photo ${idx + 1}`,
        }
      : {
          img: entry.img,
          alt: entry.alt || `${title} image ${idx + 1}`,
          title: entry.label || `${title} — Photo ${idx + 1}`,
        },
  );

  const allSlides = [
    ...showcasePhotos.map((photo) => ({
      src: photo.img,
      title: photo.label ? `${photo.label} — ${photo.date}` : `Date: ${photo.date}`,
    })),
    ...normalizedSubImages.map((photo) => ({
      src: photo.img,
      title: photo.title,
    })),
  ];

  return (
    <section className="py-20 bg-white text-gray-800">
      <div className="max-w-7xl mx-auto px-6 md:px-0">
        <div className="relative w-full aspect-[16/9] mb-12 overflow-hidden rounded-xl shadow-lg">
          <Image
            src={image}
            alt={title}
            fill
            priority
            sizes="(max-width: 1280px) 92vw, 1280px"
            className="object-cover transition-all transform duration-1000 hover:scale-105"
          />
        </div>

        <div className="mb-10">
          <p className="text-gray-700 leading-relaxed text-lg">{description}</p>
        </div>

        {sections && sections.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6 mb-14">
            {sections.map((section, idx) => {
              const Icon = typeof section.icon === "function" ? section.icon : null;
              return (
                <div
                  key={idx}
                  className="border border-green-100 rounded-xl p-6 hover:shadow-lg hover:border-primary transition-all transform duration-500"
                >
                  <div className="flex items-center gap-3 mb-3">
                    {Icon && <Icon className="text-green-600 w-5 h-5" />}
                    <h3 className="text-xl font-semibold text-green-800">
                      {section.title}
                    </h3>
                  </div>

                  {section.crops && (
                    <ul className="list-disc list-inside text-gray-700 space-y-1 pl-6">
                      {section.crops.map((crop, i) => (
                        <li key={i}>{crop}</li>
                      ))}
                    </ul>
                  )}

                  {section.details && (
                    <ul className="list-disc list-inside text-gray-700 space-y-1 pl-6">
                      {section.details.map((detail, i) => (
                        <li key={i}>{detail}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {featuredShowcase && showcasePhotos.length > 0 && (
          <div className="mb-16 rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 via-white to-emerald-50/40 p-6 md:p-10 shadow-sm">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  <FaHome className="text-sm" />
                  {featuredShowcase.subtitle}
                </span>
                <h2 className="mt-3 text-2xl md:text-3xl font-bold text-gray-900">
                  {featuredShowcase.title}
                </h2>
                <p className="mt-2 text-gray-600 leading-relaxed">
                  {featuredShowcase.description}
                </p>
              </div>

              {featuredShowcase.ctaHref && (
                <Link
                  href={featuredShowcase.ctaHref}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-semibold text-white shadow-md transition duration-300 hover:bg-primary/90 hover:shadow-lg"
                >
                  {featuredShowcase.ctaLabel || "Book Now"}
                  <FaArrowRight className="text-sm" />
                </Link>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 md:grid-flow-dense gap-5">
              {showcasePhotos.map((photo, idx) => {
                const isPortrait = photo.orientation === "portrait";
                return (
                  <div
                    key={photo.img}
                    onClick={() => setLightboxIndex(idx)}
                    className={`group relative overflow-hidden rounded-xl shadow-md cursor-pointer bg-gray-100 ${
                      isPortrait
                        ? "aspect-[4/5] md:aspect-auto md:col-start-3 md:row-start-1 md:row-span-2 md:h-full"
                        : "aspect-[16/10]"
                    }`}
                  >
                    <Image
                      src={photo.img}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 767px) 90vw, 31vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />
                    <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3">
                      <span className="text-sm md:text-base font-semibold text-white drop-shadow">
                        {photo.label}
                      </span>
                      <button
                        type="button"
                        aria-label={`View ${photo.label}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-semibold text-primary shadow transition transform duration-300 md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0"
                      >
                        <FiEye className="text-sm" />
                        View
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {checklist && checklist.length > 0 && (
          <ul className="space-y-3 mb-12 text-gray-700">
            {checklist.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <FaCheckCircle className="text-green-600 mt-1 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {quote && (
          <blockquote className="border-l-4 border-green-600 bg-green-50 p-5 rounded-md italic text-gray-700 mb-14">
            “{quote}”
          </blockquote>
        )}

        {normalizedSubImages.length > 0 && (
          <div>
            {showcasePhotos.length > 0 && (
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Outdoor Activities &amp; Island Moments
              </h3>
            )}
            <div className="grid md:grid-cols-2 gap-6">
              {normalizedSubImages.map((photo, idx) => (
                <div
                  key={photo.img}
                  onClick={() => setLightboxIndex(showcasePhotos.length + idx)}
                  className="group relative w-full aspect-[16/10] overflow-hidden rounded-xl shadow-md cursor-pointer bg-gray-100"
                >
                  <Image
                    src={photo.img}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 767px) 90vw, 46vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-end justify-center p-4 bg-black/0 group-hover:bg-black/15 transition-colors duration-300">
                    <button
                      type="button"
                      className="opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 bg-primary text-white px-5 py-2.5 rounded-md text-sm font-semibold flex items-center gap-2 shadow"
                    >
                      <FiEye className="text-base" />
                      View Photo
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {lightboxIndex >= 0 && (
        <LightboxModal
          open={lightboxIndex >= 0}
          close={() => setLightboxIndex(-1)}
          index={lightboxIndex}
          slides={allSlides}
        />
      )}
    </section>
  );
}
