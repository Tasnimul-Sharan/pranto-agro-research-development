"use client";
import { FaEye, FaBullseye } from "react-icons/fa";

const visionMissionData = {
  title: "Vision & Mission",
  vision: {
    label: "Vision",
    text: "To become Bangladesh's leading center for sustainable agro-tourism, research, and education, rooted in high-value farming and biodiversity conservation.",
  },
  mission: {
    label: "Mission",
    items: [
      "Promote high-value agriculture and fisheries through research and demonstration.",
      "Support the next generation of scientists and farmers.",
      "Offer unique agro-tourism experiences that connect people to the land.",
      "Preserve and showcase Bangladesh's agricultural heritage.",
    ],
  },
};

export default function VisionMission() {
  return (
    <section className="py-20 bg-gradient-to-br from-green-50 via-white to-green-100">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="md:text-5xl font-bold text-primary mb-2">
            {visionMissionData.title}
          </h2>
          <div className="h-1 w-20 bg-primary mx-auto rounded-full" />
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Vision */}
          <div className="bg-white border border-green-100 rounded-2xl shadow-sm hover:shadow-lg transition-all p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full blur-3xl opacity-40 -z-10" />
            <div className="flex items-center gap-3 mb-4">
              <FaEye className="text-primary text-3xl" />
              <h3 className="text-2xl font-semibold text-primary">
                {visionMissionData.vision.label}
              </h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              {visionMissionData.vision.text}
            </p>
          </div>

          {/* Mission */}
          <div className="bg-white border border-green-100 rounded-2xl shadow-sm hover:shadow-lg transition-all p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-green-100 rounded-full blur-3xl opacity-40 -z-10" />
            <div className="flex items-center gap-3 mb-4">
              <FaBullseye className="text-primary text-3xl" />
              <h3 className="text-2xl font-semibold text-primary">
                {visionMissionData.mission.label}
              </h3>
            </div>

            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              {visionMissionData.mission.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
