// "use client";
// import { useTranslation } from "next-i18next";
// import Link from "next/link";
// import { FaSeedling, FaFish, FaCampground } from "react-icons/fa";
// import SectionHeader from "./SectionHeader";

// export default function Services() {
//   const { t } = useTranslation("common");

//   const services = [
//     {
//       icon: <FaSeedling />,
//       title: t("service_1_title"),
//       description: t("service_1_desc"),
//       slug: "high-value-agriculture",
//       image: "/services/agriculture.jpg",
//     },
//     {
//       icon: <FaFish />,
//       title: t("service_2_title"),
//       description: t("service_2_desc"),
//       slug: "fisheries-aquaculture",
//       image: "/services/fisheries.jpg",
//     },
//     {
//       icon: <FaCampground />,
//       title: t("service_3_title"),
//       description: t("service_3_desc"),
//       slug: "agro-tourism-experience",
//       image: "/services/agrotourism.jpg",
//     },
//   ];

//   return (
//     <section className="min-h-screen bg-gradient-to-b from-white via-primary/30 to-white text-gray-800 py-24 px-6 relative overflow-hidden">
//       <div className="max-w-7xl mx-auto text-center relative z-10">
//         {/* 🌿 Subtitle */}
//         <SectionHeader
//           icon={<FaSeedling className="text-xl text-primary" />}
//           subtitle={t("services_subtitle") || "Our Core Offerings"}
//           title={t("services_title")}
//           description={t("services_description")}
//           align="center"
//         />

//         {/* 🧩 Service Cards */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
//           {services.map((service, index) => (
//             <div
//               key={index}
//               className="group relative rounded-xl overflow-hidden bg-white transition-all duration-500 hover:shadow-2xl"
//             >
//               {/* 🖼️ Top Image */}
//               <div className="overflow-hidden">
//                 <img
//                   src={service.image}
//                   alt={service.title}
//                   className="w-full h-full object-cover group-hover:scale-110 transition-all transform duration-1000"
//                 />
//               </div>

//               {/* 📄 Content Box */}
//               <div className="p-8 bg-white text-left">
//                 <div className="text-4xl text-primary mb-4">{service.icon}</div>
//                 <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
//                 <p className="text-sm text-gray-600 leading-relaxed mb-6">
//                   {service.description}
//                 </p>
//                 <Link
//                   href={`/services/${service.slug}`}
//                   className="text-primary font-semibold hover:text-green-700 transition-all duration-300 flex items-center gap-2"
//                 >
//                   {t("see_details")} →
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* 🌾 CTA Button */}
//         <div className="mt-20">
//           <Link
//             href="/contact"
//             className="inline-block bg-primary text-white font-semibold px-10 py-4 rounded-full hover:bg-green-700 shadow-lg hover:shadow-xl transition-all duration-300"
//           >
//             {t("services_cta")}
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";
import { useTranslation } from "next-i18next";
import Link from "next/link";
import { FaSeedling, FaFish, FaCampground } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import { FiArrowRight } from "react-icons/fi";

export default function Services() {
  const { t } = useTranslation("common");

  const services = [
    {
      icon: <FaSeedling />,
      title: t("service_1_title"),
      description: t("service_1_desc"),
      slug: "high-value-agriculture",
      image: "/services/agriculture.jpg",
    },
    {
      icon: <FaFish />,
      title: t("service_2_title"),
      description: t("service_2_desc"),
      slug: "fisheries-aquaculture",
      image: "/services/fisheries.jpg",
    },
    {
      icon: <FaCampground />,
      title: t("service_3_title"),
      description: t("service_3_desc"),
      slug: "agro-tourism-experience",
      image: "/services/agrotourism.jpg",
    },
  ];

  return (
    <section className="relative py-28 px-6 overflow-hidden bg-gradient-to-b from-white via-primary/30 to-white">
      <div className="absolute inset-0">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-200/20 rounded-full blur-2xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <SectionHeader
          icon={<FaSeedling className="text-xl text-primary" />}
          subtitle={t("services_subtitle")}
          title={t("services_title")}
          description={t("services_description")}
          align="center"
        />

        {/* Premium Clickable Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-20">
          {services.map((service, index) => (
            <Link
              key={index}
              href={`/services/${service.slug}`}
              className="
                group block relative rounded-2xl overflow-hidden
                bg-white/80 backdrop-blur-lg
                hover:shadow-[0_12px_40px_rgb(0,0,0,0.12)]
                transition-all duration-500
                hover:scale-[1.02]
                border border-gray-100
              "
            >
              {/* Image */}
              <div className="overflow-hidden h-56">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1500ms]"
                />
              </div>

              {/* Content */}
              <div className="p-8 text-left relative">
                {/* Floating Icon */}
                <div className="absolute -top-8 left-6 w-14 h-14 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                  <div className="text-3xl">{service.icon}</div>
                </div>

                <h3 className="mt-10 text-2xl font-bold text-gray-900">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mt-4 mb-6">
                  {service.description}
                </p>

                <div className="inline-flex items-center font-semibold text-primary group-hover:text-primary transition-all duration-500">
                  {t("see_details")}
                  <FiArrowRight className="ml-2 text-lg transform group-hover:translate-x-2 transition-transform duration-500" />
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </Link>
          ))}
        </div>

        <div className="mt-20">
          <Link
            href="/contact"
            className="
              inline-block bg-gradient-to-r from-primary to-Secound_primary text-white 
              font-semibold px-12 py-4 rounded-lg 
              shadow-lg hover:shadow-xl 
              hover:scale-105 active:scale-95
              transition-all duration-300
            "
          >
            {t("services_cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
