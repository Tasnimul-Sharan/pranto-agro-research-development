"use client";

import { FaMapMarkerAlt, FaRoad, FaWater } from "react-icons/fa";
import SectionHeader from "@/components/SectionHeader";

const locationData = {
  subtitle: "Location & Accessibility",
  title: "A Scenic Island Escape within the Meghna River",
  description:
    "The project is located on an island within the Meghna River system at Haripur village, Meghna Upazila, Comilla District. Access combines road travel to the Meghna ghat and a scenic riverboat ride, offering a memorable arrival experience.",

  accessOptions: [
    {
      id: 1,
      title: "Option One - Road:",
      description:
        "From Gulistan Stadium, take a bus to Meghna Ghat or Omrakanda Bridge. From there, our boat will receive you to reach the destination.",
      icon: FaRoad,
    },
    {
      id: 2,
      title: "Option Two - River:",
      description:
        "From the ghat, guests take an exciting speedboat or launch ride across the river, offering picturesque views and an exhilarating introduction to the journey.",
      icon: FaWater,
    },
  ],
};

export default function LocationAccessibility() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50 via-white to-emerald-50 py-20">
      <div className="absolute inset-0 bg-[url('/leaf-pattern.jpg')] bg-cover bg-center opacity-5" />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-12">
        <SectionHeader
          icon={<FaMapMarkerAlt className="text-xl text-primary" />}
          subtitle={locationData.subtitle}
          title={locationData.title}
          description={locationData.description}
        />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {locationData.accessOptions.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="rounded-2xl border border-primary/60 bg-white p-8 transition-shadow duration-500 hover:shadow-xl"
              >
                <div className="mb-4 flex items-center">
                  <div className="rounded-full bg-emerald-100 p-3 text-emerald-600">
                    <Icon size={22} />
                  </div>

                  <h3 className="ml-4 text-xl font-semibold text-emerald-800">
                    {item.title}
                  </h3>
                </div>

                <p className="leading-relaxed text-gray-700">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
