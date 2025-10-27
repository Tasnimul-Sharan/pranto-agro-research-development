// "use client";

// import Image from "next/image";
// import { FaCheckCircle } from "react-icons/fa";

// export default function ServicesDetails({ service }) {
//   return (
//     <section className="py-12 max-w-6xl mx-auto md:px-0 px-6">
//       {/* <div className="relative w-full h-[30rem] mb-8">
//         <Image
//           src={service.services.image}
//           alt={service.services.title}
//           fill
//           className="object-cover rounded-lg"
//         />
//       </div> */}
//       <div className="relative w-full aspect-[16/9] mb-8">
//         <Image
//           src={service.services.image}
//           alt={service.services.title}
//           fill
//           className="object-cover rounded-lg"
//         />
//       </div>

//       <div className="mb-12">
//         {/* <h2 className="text-3xl font-bold text-secondary mb-4">
//           {service.services.title}
//         </h2> */}
//         <p className="text-gray-600 leading-relaxed mb-6">
//           {service.services.description}
//         </p>

//         <ul className="space-y-3 mb-6 text-gray-700">
//           {service.services.checklist.map((item, idx) => (
//             <li key={idx} className="flex items-start gap-2">
//               <FaCheckCircle className="text-primary mt-1" />
//               <span>{item}</span>
//             </li>
//           ))}
//         </ul>

//         <blockquote className="italic text-gray-600 md:text-lg text-base border-l-4 border-primary bg-green-50 p-4 rounded-md pl-4">
//           “{service.services.quote}”
//         </blockquote>
//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         {service.services.subImages.slice(0, 2).map((img, idx) => (
//           <div key={idx} className="relative w-full md:h-[400px] h-12">
//             <Image
//               src={img}
//               alt={service.services.title}
//               fill
//               className="object-cover rounded-lg w-full h-full"
//             />
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

"use client";

import Image from "next/image";
import {
  FaCheckCircle,
  FaSeedling,
  FaLeaf,
  FaCarrot,
  FaAppleAlt,
  FaHome,
  FaHandsHelping,
  FaMusic,
} from "react-icons/fa";

const icons = {
  FaSeedling: <FaSeedling className="text-green-600 w-5 h-5" />,
  FaLeaf: <FaLeaf className="text-green-600 w-5 h-5" />,
  FaCarrot: <FaCarrot className="text-green-600 w-5 h-5" />,
  FaAppleAlt: <FaAppleAlt className="text-green-600 w-5 h-5" />,
  FaHome: <FaHome className="text-green-600 w-5 h-5" />,
  FaHandsHelping: <FaHandsHelping className="text-green-600 w-5 h-5" />,
  FaMusic: <FaMusic className="text-green-600 w-5 h-5" />,
};

export default function ServicesDetails({ service }) {
  const { image, description, checklist, quote, subImages, title, sections } =
    service.services;

  return (
    <section className="py-20 bg-white text-gray-800">
      <div className="max-w-7xl mx-auto px-6 md:px-0">
        {/* 🖼️ Feature Image */}
        <div className="relative w-full aspect-[16/9] mb-12 overflow-hidden rounded-xl shadow-md">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>

        {/* 📜 Description */}
        <div className="mb-10">
          <p className="text-gray-700 leading-relaxed text-lg">{description}</p>
        </div>

        {/* 🌿 Sections (if available) */}

        {/* {sections && sections.length > 0 && (
          <div className="space-y-8 mb-14">
            {sections.map((section, idx) => (  
              <div
                key={idx}
                className="border border-green-100 rounded-xl p-6 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 mb-3">
                  {icons[section.icon]}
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
        )} */}

        {sections && sections.length > 0 && (
          <div className="grid md:grid-cols-2 gap-6 mb-14">
            {sections.map((section, idx) => (
              <div
                key={idx}
                className="border border-green-100 rounded-xl p-6 hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 mb-3">
                  {icons[section.icon]}
                  <h3 className="text-xl font-semibold text-green-800">
                    {section.title}
                  </h3>
                </div>

                {/* Crops or Details */}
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
            {subImages.slice(0, 2).map((img, idx) => (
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

// "use client";

// import Image from "next/image";
// import { FaCheckCircle } from "react-icons/fa";

// export default function ServicesDetails({ service }) {
//   const { image, description, checklist, quote, subImages, title } =
//     service.services;

//   return (
//     <section className="py-20 bg-white text-gray-800">
//       <div className="max-w-6xl mx-auto px-6">
//         {/* 🖼️ Feature Image */}
//         <div className="relative w-full aspect-[16/9] mb-12 overflow-hidden rounded-xl shadow-md">
//           <Image
//             src={image}
//             alt={title}
//             fill
//             className="object-cover transition-transform duration-700 hover:scale-105"
//           />
//         </div>

//         {/* 📝 Description */}
//         <div className="mb-10">
//           <p className="text-gray-700 leading-relaxed text-lg">{description}</p>
//         </div>

//         {/* ✅ Checklist */}
//         {checklist && checklist.length > 0 && (
//           <ul className="grid md:grid-cols-2 gap-4 mb-12">
//             {checklist.map((item, idx) => (
//               <li key={idx} className="flex items-start gap-2">
//                 <FaCheckCircle className="text-green-600 mt-1" />
//                 <span className="text-gray-700">{item}</span>
//               </li>
//             ))}
//           </ul>
//         )}

//         {/* 💬 Quote */}
//         {quote && (
//           <blockquote className="border-l-4 border-green-600 bg-green-50 p-5 rounded-md italic text-gray-700 mb-14">
//             “{quote}”
//           </blockquote>
//         )}

//         {/* 🖼️ Sub Images */}
//         {subImages && subImages.length > 0 && (
//           <div className="grid md:grid-cols-2 gap-6">
//             {subImages.slice(0, 2).map((img, idx) => (
//               <div
//                 key={idx}
//                 className="relative w-full aspect-[16/10] overflow-hidden rounded-xl shadow-md"
//               >
//                 <Image
//                   src={img}
//                   alt={`${title} image ${idx + 1}`}
//                   fill
//                   className="object-cover transition-transform duration-700 hover:scale-105"
//                 />
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </section>
//   );
// }
