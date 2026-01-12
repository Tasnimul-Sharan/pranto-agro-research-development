"use client";
import Image from "next/image";
import {
  FaLeaf,
  FaSolarPanel,
  FaTint,
  FaRecycle,
  FaTree,
  FaSeedling,
} from "react-icons/fa";
import SectionHeader from "./SectionHeader";

export default function EnvironmentSustainability() {
  const points = [
    {
      icon: <FaRecycle className="text-primary text-xl" />,
      text: "Organic composting & soil health improvement programs",
    },
    {
      icon: <FaSolarPanel className="text-primary text-xl" />,
      text: "Solar-powered lighting across all facilities",
    },
    {
      icon: <FaTint className="text-primary text-xl" />,
      text: "Rainwater harvesting systems",
    },
    {
      icon: <FaSeedling className="text-primary text-xl" />,
      text: "No synthetic pesticides — only biocontrol methods",
    },
    {
      icon: <FaTree className="text-primary text-xl" />,
      text: "Tree plantation initiatives to enhance biodiversity",
    },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-emerald-50 via-white to-green-100 overflow-hidden">
      <div className="absolute top-10 left-10 w-40 h-40 bg-primary/10 opacity-25 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-primary/10 opacity-20 rounded-full blur-3xl"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-0 relative z-10">
        <SectionHeader
          icon={<FaSeedling className="text-3xl text-green-600" />}
          subtitle="Agro Environment"
          title="Environment & Sustainability"
          description="Our commitment to a greener future drives every initiative — from
            renewable energy and composting to biodiversity conservation and
            eco-education."
        />

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Text Column */}
          <div>
            <p className="text-gray-700 mb-6 leading-relaxed">
              Pranto Agro integrates environmentally responsible methods across
              all its operations — focusing on renewable energy, organic
              composting, and natural pest control to promote a self-sustaining
              ecosystem that nurtures both land and life.
            </p>

            <ul className="space-y-4">
              {points.map((item, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm border border-primary/5 hover:shadow-md transition-all duration-500"
                >
                  {item.icon}
                  <span className="text-gray-700">{item.text}</span>
                </li>
              ))}
            </ul>

            <p className="text-gray-700 mt-6 leading-relaxed">
              Our goal is to transform the farm into a sanctuary for wildlife
              and a living model of eco-tourism — where sustainability and
              productivity grow together in harmony.
            </p>
          </div>

          {/* Image Column */}
          {/* import Image from "next/image"; */}

          <div className="relative w-full md:h-[35rem] h-64 rounded-xl overflow-hidden">
            <Image
              src="/sustainability.jpg"
              alt="Sustainability Practices"
              fill
              className="object-cover transform hover:scale-105 transition duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            {/* <div className="absolute inset-0 bg-gradient-to-t from-green-900/30 to-transparent"></div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
