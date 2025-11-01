"use client";
import { useTranslation } from "next-i18next";
import { FaMapMarkerAlt, FaRoad, FaWater, FaLeaf } from "react-icons/fa";
import SectionHeader from "@/components/SectionHeader";

export default function LocationAccessibility() {
  const { t } = useTranslation("common");

  return (
    <section className="relative py-20 bg-gradient-to-b from-emerald-50 via-white to-emerald-50 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('/leaf-pattern.jpg')] opacity-5 bg-cover bg-center"></div>

      <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
        {/* ✅ Reusable Section Header */}
        <SectionHeader
          icon={<FaMapMarkerAlt className="text-xl text-primary" />}
          subtitle={t("location_title") || "Location & Accessibility"}
          title={t("location_heading") || "Easily Reachable by Road and River"}
          description={
            t("location_text") ||
            "Located on an island within the Meghna River, the site offers both road and river access—ensuring a scenic, adventurous, and convenient journey for all visitors."
          }
        />

        {/* 🚗 Road & River Access Grid */}
        <div className="grid md:grid-cols-2 gap-8 mt-12">
          {/* River Accessibility */}
          <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-shadow duration-300 border border-primary/60">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-emerald-100 rounded-full text-emerald-600">
                <FaWater size={22} />
              </div>
              <h3 className="text-xl font-semibold text-emerald-800 ml-4">
                {t("location_river") || "River Journey"}
              </h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              {t("location_river_text") ||
                "From the ghat, visitors enjoy a picturesque speedboat or launch ride across the Meghna River—a truly enchanting start to their visit."}
            </p>
          </div>

          {/* Road Accessibility */}
          <div className="bg-white rounded-2xl p-8 hover:shadow-xl transition-shadow duration-500 border border-primary/60">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-emerald-100 rounded-full text-emerald-600">
                <FaRoad size={22} />
              </div>
              <h3 className="text-xl font-semibold text-emerald-800 ml-4">
                {t("location_road") || "Road Access"}
              </h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              {t("location_road_text") ||
                "Travelers can reach Meghna ghat (port) by road, where the journey continues toward the island destination."}
            </p>
          </div>
        </div>
        {/* <div className="mt-12 px-2">
          <div className="mx-auto max-w-xl text-center">
            <div className="h-1 w-20 mx-auto bg-primary rounded-full mb-3"></div>
            <p className="text-gray-800 font-medium text-lg">
              {t("location_bottom_text") ||
                "Our boat will receive you to reach the destination."}
            </p>
          </div>
        </div> */}
      </div>
    </section>
  );
}
