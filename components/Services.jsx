// "use client";
// import { useTranslation } from "next-i18next";
// import { FaSeedling, FaFish, FaCampground } from "react-icons/fa";

// export default function Services() {
//   const { t } = useTranslation("common");

//   const services = [
//     {
//       icon: <FaSeedling />,
//       title: t("service_1_title"),
//       description: t("service_1_desc"),
//     },
//     {
//       icon: <FaFish />,
//       title: t("service_2_title"),
//       description: t("service_2_desc"),
//     },
//     {
//       icon: <FaCampground />,
//       title: t("service_3_title"),
//       description: t("service_3_desc"),
//     },
//   ];

//   return (
//     <section className="min-h-screen bg-gradient-to-b from-white via-green-50 to-white text-gray-800 py-24 px-6">
//       <div className="max-w-6xl mx-auto text-center">
//         {/* Title */}
//         <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 tracking-tight">
//           {t("services_title")}
//         </h1>

//         {/* Description */}
//         <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
//           {t("services_description")}
//         </p>

//         {/* Service Cards */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
//           {services.map((service, index) => (
//             <div
//               key={index}
//               className="group relative bg-white rounded-xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 hover:bg-primary hover:text-white flex flex-col justify-between"
//             >
//               <div>
//                 <div className="flex justify-center mb-6">
//                   <div className="text-5xl text-primary group-hover:text-white transition-colors duration-500">
//                     {service.icon}
//                   </div>
//                 </div>

//                 <h3 className="text-2xl font-semibold mb-4 group-hover:text-white transition-colors duration-500">
//                   {service.title}
//                 </h3>

//                 <p className="text-sm leading-relaxed text-gray-600 group-hover:text-green-100 transition-colors duration-500">
//                   {service.description}
//                 </p>
//               </div>

//               <div className="mt-8">
//                 <a
//                   href="/services"
//                   className="inline-block text-sm font-semibold px-5 py-2 border border-primary text-primary rounded-full group-hover:bg-white group-hover:text-primary transition-all duration-500 hover:scale-105"
//                 >
//                   {t("see_details")}
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="mt-20">
//           <a
//             href="/contact"
//             className="inline-block bg-primary text-white font-semibold px-10 py-4 rounded-full hover:bg-green-700 shadow-lg hover:shadow-xl transition-all duration-300"
//           >
//             {t("services_cta")}
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

// "use client";
// import { useTranslation } from "next-i18next";
// import Link from "next/link";
// import { FaSeedling, FaFish, FaCampground } from "react-icons/fa";

// export default function Services() {
//   const { t } = useTranslation("common");

//   const services = [
//     {
//       icon: <FaSeedling />,
//       title: t("service_1_title"),
//       description: t("service_1_desc"),
//       slug: "high-value-agriculture",
//     },
//     {
//       icon: <FaFish />,
//       title: t("service_2_title"),
//       description: t("service_2_desc"),
//       slug: "fisheries-aquaculture",
//     },
//     {
//       icon: <FaCampground />,
//       title: t("service_3_title"),
//       description: t("service_3_desc"),
//       slug: "agro-tourism-experience",
//     },
//   ];

//   return (
//     <section className="min-h-screen bg-gradient-to-b from-white via-green-50 to-white text-gray-800 py-24 px-6">
//       <div className="max-w-6xl mx-auto text-center">
//         {/* Title */}
//         <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 tracking-tight">
//           {t("services_title")}
//         </h1>

//         {/* Description */}
//         <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
//           {t("services_description")}
//         </p>

//         {/* Service Cards */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
//           {services.map((service, index) => (
//             <div
//               key={index}
//               className="group relative bg-white rounded-xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 hover:bg-primary hover:text-white flex flex-col justify-between"
//             >
//               <div>
//                 <div className="flex justify-center mb-6">
//                   <div className="text-5xl text-primary group-hover:text-white transition-colors duration-500">
//                     {service.icon}
//                   </div>
//                 </div>

//                 <h3 className="text-2xl font-semibold mb-4 group-hover:text-white transition-colors duration-500">
//                   {service.title}
//                 </h3>

//                 <p className="text-sm leading-relaxed text-gray-600 group-hover:text-green-100 transition-colors duration-500">
//                   {service.description}
//                 </p>
//               </div>

//               <div className="mt-8">
//                 <Link
//                   href={`/services/${service.slug}`}
//                   className="inline-block text-sm font-semibold px-5 py-2 border border-primary text-primary rounded-full group-hover:bg-white group-hover:text-primary transition-all duration-500 hover:scale-105"
//                 >
//                   {t("see_details")}
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>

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

// "use client";
// import { useTranslation } from "next-i18next";
// import Link from "next/link";
// import {
//   FaSeedling,
//   FaFish,
//   FaCampground,
//   FaLeaf,
//   FaHandsHelping,
// } from "react-icons/fa";
// import SectionHeader from "./SectionHeader";

// export default function Services() {
//   const { t } = useTranslation("common");

//   const services = [
//     {
//       icon: <FaSeedling />,
//       title: t("service_1_title"),
//       description: t("service_1_desc"),
//       slug: "high-value-agriculture",
//     },
//     {
//       icon: <FaFish />,
//       title: t("service_2_title"),
//       description: t("service_2_desc"),
//       slug: "fisheries-aquaculture",
//     },
//     {
//       icon: <FaCampground />,
//       title: t("service_3_title"),
//       description: t("service_3_desc"),
//       slug: "agro-tourism-experience",
//     },
//   ];

//   return (
//     <section className="min-h-screen bg-gradient-to-b from-white via-green-50 to-white text-gray-800 py-24 px-6 relative overflow-hidden">
//       <div className="max-w-6xl mx-auto text-center relative z-10">
//         {/* 🌿 Subtitle */}
//         <SectionHeader
//           icon={<FaSeedling className="text-xl text-primary" />}
//           subtitle={t("services_subtitle") || "Our Core Offerings"}
//           title={t("services_title")}
//           description={t("services_description")}
//           align="center"
//         />

//         {/* 🧩 Service Cards */}
//         <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
//           {services.map((service, index) => (
//             <div
//               key={index}
//               className="group relative bg-white rounded-xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 hover:bg-primary hover:text-white flex flex-col justify-between border border-green-100 hover:border-transparent"
//             >
//               <div>
//                 <div className="flex justify-center mb-6">
//                   <div className="text-5xl text-primary group-hover:text-white transition-colors duration-500">
//                     {service.icon}
//                   </div>
//                 </div>

//                 <h3 className="text-2xl font-semibold mb-4 group-hover:text-white transition-colors duration-500">
//                   {service.title}
//                 </h3>

//                 <p className="text-sm leading-relaxed text-gray-600 group-hover:text-green-100 transition-colors duration-500">
//                   {service.description}
//                 </p>
//               </div>

//               <div className="mt-8">
//                 <Link
//                   href={`/services/${service.slug}`}
//                   className="inline-block text-sm font-semibold px-5 py-2 border border-primary text-primary rounded-full group-hover:bg-white group-hover:text-primary transition-all duration-500 hover:scale-105"
//                 >
//                   {t("see_details")}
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

export default function Services() {
  const { t } = useTranslation("common");

  const services = [
    {
      icon: <FaSeedling />,
      title: t("service_1_title"),
      description: t("service_1_desc"),
      slug: "high-value-agriculture",
      image: "/services/service1.jpg",
    },
    {
      icon: <FaFish />,
      title: t("service_2_title"),
      description: t("service_2_desc"),
      slug: "fisheries-aquaculture",
      image: "/services/service2.jpg",
    },
    {
      icon: <FaCampground />,
      title: t("service_3_title"),
      description: t("service_3_desc"),
      slug: "agro-tourism-experience",
      image: "/services/service3.jpeg",
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-white via-green-50 to-white text-gray-800 py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto text-center relative z-10">
        {/* 🌿 Subtitle */}
        <SectionHeader
          icon={<FaSeedling className="text-xl text-primary" />}
          subtitle={t("services_subtitle") || "Our Core Offerings"}
          title={t("services_title")}
          description={t("services_description")}
          align="center"
        />

        {/* 🧩 Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative rounded-xl shadow-lg overflow-hidden bg-white transition-all duration-500 hover:shadow-2xl"
            >
              {/* 🖼️ Top Image */}
              <div className="overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all transform duration-1000"
                />
              </div>

              {/* 📄 Content Box */}
              <div className="p-8 bg-white text-left">
                <div className="text-4xl text-primary mb-4">{service.icon}</div>
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <Link
                  href={`/services/${service.slug}`}
                  className="text-primary font-semibold hover:text-green-700 transition-all duration-300 flex items-center gap-2"
                >
                  {t("see_details")} →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* 🌾 CTA Button */}
        <div className="mt-20">
          <Link
            href="/contact"
            className="inline-block bg-primary text-white font-semibold px-10 py-4 rounded-full hover:bg-green-700 shadow-lg hover:shadow-xl transition-all duration-300"
          >
            {t("services_cta")}
          </Link>
        </div>
      </div>
    </section>
  );
}
