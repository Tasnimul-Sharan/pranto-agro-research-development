"use client";

import Image from "next/image";
import { FaCheckCircle } from "react-icons/fa";

// const icons = {
//   FaSeedling: <FaSeedling className="text-green-600 w-5 h-5" />,
//   FaLeaf: <FaLeaf className="text-green-600 w-5 h-5" />,
//   FaCarrot: <FaCarrot className="text-green-600 w-5 h-5" />,
//   FaAppleAlt: <FaAppleAlt className="text-green-600 w-5 h-5" />,
//   FaHome: <FaHome className="text-green-600 w-5 h-5" />,
//   FaHandsHelping: <FaHandsHelping className="text-green-600 w-5 h-5" />,
//   FaMusic: <FaMusic className="text-green-600 w-5 h-5" />,
// };

export default function ServicesDetails({ service }) {
  const { image, description, checklist, quote, subImages, title, sections } =
    service.services;

  return (
    <section className="py-20 bg-white text-gray-800">
      <div className="max-w-7xl mx-auto px-6 md:px-0">
        <div className="relative w-full aspect-[16/9] mb-12 overflow-hidden rounded-xl">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-all transform duration-1000 hover:scale-105"
          />
        </div>

        <div className="mb-10">
          <p className="text-gray-700 leading-relaxed text-lg">{description}</p>
        </div>

        {sections && sections.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6 mb-14">
            {sections.map((section, idx) => (
              <div
                key={idx}
                className="border border-green-100 rounded-xl p-6 hover:shadow-lg hover:border-primary transition-all transform duration-500"
              >
                {/* <div className="flex items-center gap-3 mb-3">
                  {icons[section.icon]}
                  <h3 className="text-xl font-semibold text-green-800">
                    {section.title}
                  </h3>
                </div> */}
                <div className="flex items-center gap-3 mb-3">
                  {section.icon && (
                    <section.icon className="text-green-600 w-5 h-5" />
                  )}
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
            ))}
          </div>
        )}

        {/* ✅ Checklist */}
        {checklist && checklist.length > 0 && (
          <ul className="space-y-3 mb-12 text-gray-700">
            {checklist.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <FaCheckCircle className="text-green-600 mt-1" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {/* 💬 Quote */}
        {quote && (
          <blockquote className="border-l-4 border-green-600 bg-green-50 p-5 rounded-md italic text-gray-700 mb-14">
            “{quote}”
          </blockquote>
        )}

        {/* 🖼️ Sub Images */}
        {subImages && subImages.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6">
            {subImages.map((img, idx) => (
              <div
                key={idx}
                className="relative w-full aspect-[16/10] overflow-hidden rounded-xl shadow-md"
              >
                <Image
                  src={img}
                  alt={`${title} image ${idx + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
