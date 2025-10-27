// "use client";
// import { useTranslation } from "next-i18next";

// export default function VisionMission() {
//   const { t } = useTranslation("common");

//   return (
//     <section className="py-16 px-6 bg-white">
//       <div className="max-w-5xl mx-auto">
//         <h2 className="text-3xl font-semibold text-green-800 mb-4">
//           {t("vision_mission_title")}
//         </h2>

//         <p className="text-gray-700 mb-4">
//           <strong>{t("vision")}:</strong> {t("vision_text")}
//         </p>

//         <div className="text-gray-700">
//           <strong>{t("mission")}:</strong>
//           <ul className="list-disc pl-6 mt-3 space-y-2">
//             <li>{t("mission_1")}</li>
//             <li>{t("mission_2")}</li>
//             <li>{t("mission_3")}</li>
//             <li>{t("mission_4")}</li>
//           </ul>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";
import { useTranslation } from "next-i18next";
import { FaEye, FaBullseye } from "react-icons/fa";

export default function VisionMission() {
  const { t } = useTranslation("common");

  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-white to-green-100">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-green-800 mb-2">
            {t("vision_mission_title")}
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Vision Card */}
          <div className="bg-white border border-green-100 rounded-2xl shadow-sm hover:shadow-lg transition-all p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full blur-3xl opacity-40 -z-10"></div>
            <div className="flex items-center gap-3 mb-4">
              <FaEye className="text-green-600 text-2xl" />
              <h3 className="text-2xl font-semibold text-green-800">
                {t("vision")}
              </h3>
            </div>
            <p className="text-gray-700 leading-relaxed">{t("vision_text")}</p>
          </div>

          {/* Mission Card */}
          <div className="bg-white border border-green-100 rounded-2xl shadow-sm hover:shadow-lg transition-all p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full blur-3xl opacity-40 -z-10"></div>
            <div className="flex items-center gap-3 mb-4">
              <FaBullseye className="text-green-600 text-2xl" />
              <h3 className="text-2xl font-semibold text-green-800">
                {t("mission")}
              </h3>
            </div>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>{t("mission_1")}</li>
              <li>{t("mission_2")}</li>
              <li>{t("mission_3")}</li>
              <li>{t("mission_4")}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// "use client";

// import Image from "next/image";
// import { useTranslation } from "next-i18next";

// export default function VisionMission() {
//   const { t } = useTranslation("common");

//   return (
//     <section className="bg-white py-16 px-6">
//       <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
//         {/* ===== Left Side (Images + Experience) ===== */}
//         <div className="relative flex justify-center">
//           {/* Small Top Image */}
//           <div className="absolute -top-10 -left-10 w-40 h-40 md:w-48 md:h-48 z-10">
//             <Image
//               src="/images/garden-small.jpg"
//               alt="Small gardening"
//               fill
//               className="object-cover rounded shadow-md"
//             />
//           </div>

//           {/* Main Image */}
//           <div className="relative w-[350px] h-[460px] md:w-[420px] md:h-[520px]">
//             <Image
//               src="/images/garden-main.jpg"
//               alt="Gardener"
//               fill
//               className="object-cover rounded shadow-lg"
//             />
//           </div>

//           {/* Vertical Text */}
//           <div className="absolute -left-16 bottom-10 rotate-[-90deg] origin-left">
//             <p className="text-green-900 font-bold text-5xl leading-none">
//               23<span className="text-4xl align-super">+</span>
//               <span className="text-base font-medium ml-2">
//                 Year of Experience
//               </span>
//             </p>
//           </div>
//         </div>

//         {/* ===== Right Side (Vision + Mission) ===== */}
//         <div>
//           {/* Section Label */}
//           <div className="mb-6">
//             <button className="border border-gray-300 px-4 py-1 text-sm text-gray-700 rounded">
//               • {t("about_gardening")}
//             </button>
//           </div>

//           {/* Title */}
//           <h2 className="text-4xl md:text-5xl font-bold text-green-900 mb-6 leading-snug">
//             {t("vision_mission_title")}
//           </h2>

//           {/* Vision */}
//           <p className="text-gray-700 mb-6">
//             <strong className="text-green-900">{t("vision")}:</strong>{" "}
//             {t("vision_text")}
//           </p>

//           {/* Mission */}
//           <div className="text-gray-700">
//             <strong className="text-green-900">{t("mission")}:</strong>
//             <ul className="list-disc pl-6 mt-3 space-y-2">
//               <li>{t("mission_1")}</li>
//               <li>{t("mission_2")}</li>
//               <li>{t("mission_3")}</li>
//               <li>{t("mission_4")}</li>
//             </ul>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
