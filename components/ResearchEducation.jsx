"use client";
import Image from "next/image";
import {
  FaFlask,
  FaLeaf,
  FaUniversity,
  FaHandsHelping,
  FaSeedling,
} from "react-icons/fa";
import SectionHeader from "./SectionHeader";

export default function ResearchEducation() {
  return (
    <section className="py-20 bg-gradient-to-br from-emerald-50 via-white to-emerald-100 relative overflow-hidden">
      {/* Decorative blur circles */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-emerald-200 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-48 h-48 bg-green-200 rounded-full opacity-20 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        {/* <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-green-800 mb-3">
            Research & Education
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Pranto Agro is not just a tourism destination — it’s a living
            laboratory for innovation, sustainability, and knowledge-sharing in
            agriculture.
          </p>
          <div className="h-1 w-20 bg-green-500 mx-auto mt-4 rounded-full"></div>
        </div> */}

        <SectionHeader
          icon={<FaSeedling className="text-3xl text-green-600" />}
          subtitle="Research & Education"
          title="Pranto Agro Research & Development Initiatives"
          description="Pranto Agro is not just a tourism destination — it’s a living laboratory for innovation, sustainability, and knowledge-sharing in agriculture."
        />

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left Text Block */}
          <div>
            <p className="text-gray-700 leading-relaxed mb-6">
              Through research, experimentation, and collaboration, we aim to
              build a model of sustainable agriculture that empowers farmers,
              educates students, and fosters eco-friendly development.
            </p>

            <div className="bg-white border border-green-100 rounded-2xl shadow-sm hover:shadow-lg transition-all p-8">
              <h3 className="font-semibold text-green-800 mb-4 text-lg">
                Key Initiatives & Opportunities
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start gap-3">
                  <FaLeaf className="text-green-600 mt-1" />
                  Free support for agricultural students and researchers
                </li>
                <li className="flex items-start gap-3">
                  <FaFlask className="text-green-600 mt-1" />
                  Land access for pilot experiments and field trials
                </li>
                <li className="flex items-start gap-3">
                  <FaHandsHelping className="text-green-600 mt-1" />
                  Assistance in land preparation, planting, and harvesting
                </li>
                <li className="flex items-start gap-3">
                  <FaSeedling className="text-green-600 mt-1" />
                  On-site lodging and meals for research teams
                </li>
                <li className="flex items-start gap-3">
                  <FaUniversity className="text-green-600 mt-1" />
                  Partnerships with universities, colleges, and NGOs
                </li>
              </ul>
            </div>
          </div>

          {/* Right Side Illustration */}
          {/* import Image from "next/image"; */}

          <div className="relative w-full md:h-[420px] h-64 rounded-2xl overflow-hidden shadow-lg">
            <Image
              src="/research.jpg"
              alt="Agricultural Research"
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
