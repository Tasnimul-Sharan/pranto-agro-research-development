"use client";
import useHasMounted from "@/Hooks/useHasMounted";
import React from "react";
import { useTranslation } from "react-i18next";
import { FaSeedling, FaLeaf, FaAppleAlt, FaCarrot } from "react-icons/fa";

const iconMap = {
  seedling: FaSeedling,
  leaf: FaLeaf,
  apple: FaAppleAlt,
  carrot: FaCarrot,
};

export default function AgriculturalExcellence() {
  const { t } = useTranslation("common");
  const hasMounted = useHasMounted(); // ✅ mount check

  // Prevent hydration mismatch
  if (!hasMounted) {
    return (
      <div className="w-full h-[60vh] bg-green-50 animate-pulse rounded-xl" />
    );
  }

  const data = t("agriculture", { returnObjects: true }) || {};
  const sections = Array.isArray(data.sections) ? data.sections : [];

  return (
    <section
      id="agriculture"
      className="relative py-20 px-6 bg-gradient-to-b from-white to-green-50 overflow-hidden"
    >
      {/* Decorative background */}
      <div className="absolute inset-0 bg-[url('/leaf-pattern.jpg')] bg-center bg-cover opacity-5 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-green-800 mb-4">
          {data.title}
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto mb-12">
          {data.description}
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {sections.map((section, i) => {
            const Icon = iconMap[section.icon] || FaLeaf;
            return (
              <div
                key={i}
                className="relative bg-gradient-to-b from-green-50 to-emerald-100 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 group border border-green-100"
              >
                <div className="flex flex-col items-center text-center">
                  <div className="mb-4 bg-white rounded-full p-4 shadow-sm group-hover:scale-110 transition-transform duration-300">
                    <Icon className="text-green-600 text-3xl" />
                  </div>
                  <h3 className="font-semibold text-lg text-green-800 mb-3">
                    {section.title}
                  </h3>
                  <ul className="text-gray-700 text-sm space-y-1">
                    {section.crops?.map((crop, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-600 rounded-full"></span>
                        {crop}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
