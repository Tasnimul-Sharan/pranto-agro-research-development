export default function ResearchEducation() {
  return (
    <section className="py-16 px-6 bg-emerald-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-semibold text-green-800 mb-4">
          Research & Education
        </h2>

        <p className="text-gray-700 mb-4 leading-relaxed">
          Pranto Agro is not just a tourism destination — it is a living
          laboratory dedicated to fostering agricultural innovation and
          education. Through research, experimentation, and collaboration, we
          aim to create a model for sustainable and modern farming practices.
        </p>

        <div className="bg-white rounded-lg shadow p-6">
          {/* <h3 className="font-semibold mb-3 text-green-800">
            Key Initiatives & Opportunities
          </h3> */}
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>Free support for agricultural students and researchers</li>
            <li>Land access for pilot experiments and field trials</li>
            <li>
              Assistance in land preparation, planting, weeding, and harvesting
            </li>
            <li>On-site lodging and meals for research teams</li>
            <li>
              Partnerships with universities, agricultural colleges, and NGOs
              for long-term collaboration
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

// "use client";
// import {
//   FaFlask,
//   FaLeaf,
//   FaUniversity,
//   FaHandsHelping,
//   FaSeedling,
// } from "react-icons/fa";

// export default function ResearchEducation() {
//   return (
//     <section className="py-20 bg-gradient-to-br from-emerald-50 via-white to-emerald-100 relative overflow-hidden">
//       {/* Decorative blur circles */}
//       <div className="absolute top-10 left-10 w-40 h-40 bg-emerald-200 rounded-full opacity-30 blur-3xl"></div>
//       <div className="absolute bottom-10 right-10 w-48 h-48 bg-green-200 rounded-full opacity-20 blur-3xl"></div>

//       <div className="max-w-6xl mx-auto px-6 relative z-10">
//         {/* Section Header */}
//         <div className="text-center mb-14">
//           <h2 className="text-4xl font-bold text-green-800 mb-3">
//             Research & Education
//           </h2>
//           <p className="text-gray-600 max-w-3xl mx-auto">
//             Pranto Agro is not just a tourism destination — it’s a living
//             laboratory for innovation, sustainability, and knowledge-sharing in
//             agriculture.
//           </p>
//           <div className="h-1 w-20 bg-green-500 mx-auto mt-4 rounded-full"></div>
//         </div>

//         {/* Content */}
//         <div className="grid md:grid-cols-2 gap-10 items-start">
//           {/* Left Text Block */}
//           <div>
//             <p className="text-gray-700 leading-relaxed mb-6">
//               Through research, experimentation, and collaboration, we aim to
//               build a model of sustainable agriculture that empowers farmers,
//               educates students, and fosters eco-friendly development.
//             </p>

//             <div className="bg-white border border-green-100 rounded-2xl shadow-sm hover:shadow-lg transition-all p-8">
//               <h3 className="font-semibold text-green-800 mb-4 text-lg">
//                 Key Initiatives & Opportunities
//               </h3>
//               <ul className="space-y-3 text-gray-700">
//                 <li className="flex items-start gap-3">
//                   <FaLeaf className="text-green-600 mt-1" />
//                   Free support for agricultural students and researchers
//                 </li>
//                 <li className="flex items-start gap-3">
//                   <FaFlask className="text-green-600 mt-1" />
//                   Land access for pilot experiments and field trials
//                 </li>
//                 <li className="flex items-start gap-3">
//                   <FaHandsHelping className="text-green-600 mt-1" />
//                   Assistance in land preparation, planting, and harvesting
//                 </li>
//                 <li className="flex items-start gap-3">
//                   <FaSeedling className="text-green-600 mt-1" />
//                   On-site lodging and meals for research teams
//                 </li>
//                 <li className="flex items-start gap-3">
//                   <FaUniversity className="text-green-600 mt-1" />
//                   Partnerships with universities, colleges, and NGOs
//                 </li>
//               </ul>
//             </div>
//           </div>

//           {/* Right Side Illustration */}
//           <div className="relative w-full md:h-[420px] h-64 rounded-2xl overflow-hidden shadow-lg">
//             <img
//               src="/images/research-lab.jpg"
//               alt="Agricultural Research"
//               className="object-cover w-full h-full transform hover:scale-105 transition duration-700"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-green-900/30 to-transparent"></div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
