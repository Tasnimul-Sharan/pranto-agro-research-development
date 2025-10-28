// "use client";
// import Image from "next/image";
// import { FaLeaf, FaSeedling, FaFish, FaCampground } from "react-icons/fa";
// import SectionHeader from "@/components/SectionHeader"; // ✅ reuse your reusable header

// export default function AboutSection() {
//   return (
//     <section className="py-20 bg-gradient-to-b from-white via-green-50/50 to-white text-gray-800">
//       <div className="max-w-6xl mx-auto px-6">
//         {/* 🌿 Section Header */}
//         <SectionHeader
//           icon={<FaLeaf className="text-xl text-primary" />}
//           subtitle="About Us"
//           title="Pranto Agro Research & Development Initiatives"
//           description="A pioneering agro-fisheries and tourism project combining sustainable farming, scientific research, and immersive agro-tourism on the banks of the Meghna River, Comilla."
//         />

//         {/* 🌾 Two-column layout */}
//         <div className="grid md:grid-cols-2 gap-10 items-center mt-12">
//           {/* Left Side - Image */}
//           <div className="relative rounded-2xl overflow-hidden shadow-lg">
//             <Image
//               src="/images/about/agro-farm.jpg"
//               alt="Pranto Agro Farm View"
//               width={600}
//               height={400}
//               className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
//           </div>

//           {/* Right Side - Content */}
//           <div>
//             <h3 className="text-2xl font-semibold text-primary mb-4">
//               Cultivating Sustainability, Innovation & Experience
//             </h3>
//             <p className="text-gray-700 leading-relaxed mb-4">
//               Located in Horipur village of Meghna Upazila, Comilla, Pranto Agro
//               stands as Bangladesh’s first integrated agro-tourism and research
//               hub. Surrounded by the Meghna River, it offers a one-of-a-kind
//               destination where agriculture meets adventure.
//             </p>

//             <p className="text-gray-700 leading-relaxed mb-4">
//               From cultivating high-value crops like melons, capsicums, and
//               grapes, to managing large-scale fisheries and hosting hands-on
//               farming activities — every aspect of Pranto Agro is designed to
//               connect people with nature and innovation.
//             </p>

//             <div className="grid sm:grid-cols-3 gap-4 mt-6">
//               <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all border-t-4 border-primary/60">
//                 <FaSeedling className="text-3xl text-primary mb-2" />
//                 <p className="font-medium text-sm">High-Value Agriculture</p>
//               </div>
//               <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all border-t-4 border-primary/60">
//                 <FaFish className="text-3xl text-primary mb-2" />
//                 <p className="font-medium text-sm">Fisheries & Aquaculture</p>
//               </div>
//               <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-all border-t-4 border-primary/60">
//                 <FaCampground className="text-3xl text-primary mb-2" />
//                 <p className="font-medium text-sm">Agro-Tourism Experience</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";
import Image from "next/image";
import { FaLeaf, FaSeedling, FaFish, FaCampground } from "react-icons/fa";
import SectionHeader from "@/components/SectionHeader";

export default function AboutSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-green-50/50 to-white text-gray-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* 🌿 Section Header */}
        <SectionHeader
          icon={<FaLeaf className="text-xl text-primary" />}
          subtitle="About Us"
          title="Pranto Agro Research & Development Initiatives"
          description="A pioneering agro-fisheries and tourism project combining sustainable farming, scientific research, and immersive agro-tourism on the banks of the Meghna River, Comilla."
        />

        {/* 🌾 Two-column layout */}
        <div className="grid md:grid-cols-2 gap-12 items-center mt-16">
          {/* Left Image */}
          <div className="relative rounded-xl h-[32rem] overflow-hidden group">
            <Image
              src="/about.jpg"
              alt="Pranto Agro Farm View"
              width={1200}
              height={1200}
              priority
              className="w-full h-full object-cover group-hover:scale-105 transition-all transform duration-700 ease-out"
            />
            {/* <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div> */}
          </div>

          {/* Right Content */}
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-semibold text-primary">
              Cultivating Sustainability, Innovation & Experience
            </h3>

            <p className="text-gray-700 leading-relaxed">
              Located in Horipur village of Meghna Upazila, Comilla, Pranto Agro
              stands as Bangladesh’s first integrated agro-tourism and research
              hub. Surrounded by the Meghna River, it offers a one-of-a-kind
              destination where agriculture meets innovation and learning.
            </p>

            <p className="text-gray-700 leading-relaxed">
              From cultivating high-value crops like melons, capsicums, and
              grapes to managing large-scale fisheries and hosting hands-on
              farming activities — every aspect of Pranto Agro is designed to
              connect people with sustainability and progress.
            </p>

            {/* Feature Cards */}
            <div className="grid sm:grid-cols-3 gap-5 pt-4">
              {[
                {
                  icon: <FaSeedling className="text-3xl text-primary mb-2" />,
                  title: "High-Value Agriculture",
                },
                {
                  icon: <FaFish className="text-3xl text-primary mb-2" />,
                  title: "Fisheries & Aquaculture",
                },
                {
                  icon: <FaCampground className="text-3xl text-primary mb-2" />,
                  title: "Agro-Tourism Experience",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all border border-t-4 border-primary/60 duration-300"
                >
                  {item.icon}
                  <p className="font-semibold text-gray-800 text-sm mt-1">
                    {item.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
