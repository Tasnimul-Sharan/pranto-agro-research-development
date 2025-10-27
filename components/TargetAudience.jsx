// export default function TargetAudience() {
//   return (
//     <section className="py-16 px-6 bg-white">
//       <div className="max-w-5xl mx-auto">
//         <h2 className="text-3xl font-semibold text-green-800 mb-4">
//           Target Audience
//         </h2>
//         <div className="grid md:grid-cols-2 gap-6 text-gray-700">
//           <ul className="list-disc pl-6 space-y-2">
//             <li>Families seeking eco-friendly vacations</li>
//             <li>University students and researchers</li>
//             <li>Nature photographers and documentary makers</li>
//           </ul>
//           <ul className="list-disc pl-6 space-y-2">
//             <li>Agro-enthusiasts and hobby farmers</li>
//             <li>NGOs and international development agencies</li>
//           </ul>
//         </div>
//       </div>
//     </section>
//   );
// }



"use client";
import { FaLeaf, FaUsers, FaCamera, FaGlobe, FaBookOpen } from "react-icons/fa";

export default function TargetAudience() {
  const audiences = [
    { icon: <FaUsers />, text: "Families seeking eco-friendly vacations" },
    { icon: <FaBookOpen />, text: "University students and researchers" },
    { icon: <FaCamera />, text: "Nature photographers and documentary makers" },
    { icon: <FaLeaf />, text: "Agro-enthusiasts and hobby farmers" },
    { icon: <FaGlobe />, text: "NGOs and international development agencies" },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-green-50 via-white to-emerald-50 overflow-hidden">
      <div className="absolute inset-0 bg-[url('/images/leaf-pattern.svg')] opacity-10 bg-cover bg-center"></div>
      <div className="relative max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-green-800 mb-10">
          Target Audience
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {audiences.map((item, i) => (
            <div
              key={i}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl shadow-md hover:shadow-xl transition-all p-6 flex items-center gap-4 border border-green-100 hover:border-green-300"
            >
              <div className="text-green-700 text-3xl group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <p className="text-gray-700 font-medium text-left leading-snug">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
