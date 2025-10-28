// "use client";
// import { useTranslation } from "next-i18next";
// import { FaMapMarkerAlt, FaRoad, FaWater } from "react-icons/fa";

// export default function LocationAccessibility() {
//   const { t } = useTranslation("common");

//   return (
//     <section className="relative py-20 bg-gradient-to-b from-emerald-50 via-white to-emerald-50 overflow-hidden">
//       <div className="absolute inset-0 bg-[url('/patterns/leaf-pattern.svg')] opacity-5 bg-cover bg-center"></div>

//       <div className="relative max-w-6xl mx-auto px-6 lg:px-12">
//         <div className="text-center mb-12">
//           <span className="inline-block text-sm font-semibold text-emerald-700 uppercase tracking-widest mb-2">
//             <FaMapMarkerAlt className="inline mr-2 text-emerald-700" />
//             {t("location_title")}
//           </span>
//           <h2 className="text-4xl font-bold text-emerald-900 mb-4 leading-tight">
//             {t("location_heading")}
//           </h2>
//           <p className="text-gray-600 max-w-2xl mx-auto">
//             {t("location_text")}
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8">
//           <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 border border-emerald-100">
//             <div className="flex items-center mb-4">
//               <div className="p-3 bg-emerald-100 rounded-full text-emerald-600">
//                 <FaRoad size={22} />
//               </div>
//               <h3 className="text-xl font-semibold text-emerald-800 ml-4">
//                 {t("location_road")}
//               </h3>
//             </div>
//             <p className="text-gray-700 leading-relaxed">
//               {t("location_road_text")}
//             </p>
//           </div>

//           {/* River Accessibility */}
//           <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 border border-emerald-100">
//             <div className="flex items-center mb-4">
//               <div className="p-3 bg-emerald-100 rounded-full text-emerald-600">
//                 <FaWater size={22} />
//               </div>
//               <h3 className="text-xl font-semibold text-emerald-800 ml-4">
//                 {t("location_river")}
//               </h3>
//             </div>
//             <p className="text-gray-700 leading-relaxed">
//               {t("location_river_text")}
//             </p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";
import { useTranslation } from "next-i18next";
import { FaMapMarkerAlt, FaRoad, FaWater, FaLeaf } from "react-icons/fa";
import SectionHeader from "@/components/SectionHeader";

export default function LocationAccessibility() {
  const { t } = useTranslation("common");

  return (
    <section className="relative py-20 bg-gradient-to-b from-emerald-50 via-white to-emerald-50 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('/patterns/leaf-pattern.svg')] opacity-5 bg-cover bg-center"></div>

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
          {/* Road Accessibility */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 border border-emerald-100">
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

          {/* River Accessibility */}
          <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow duration-300 border border-emerald-100">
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
        </div>
      </div>
    </section>
  );
}
