"use client";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { FaSeedling } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import { servicesData } from "@/data/servicesData";

export default function Services() {
  const { header, services, cta, seeDetails } = servicesData;

  return (
    <section className="relative py-28 px-6 overflow-hidden bg-gradient-to-b from-white via-primary/30 to-white">
      <div className="absolute inset-0">
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-200/20 rounded-full blur-2xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10 text-center">
        <SectionHeader
          icon={<FaSeedling className="text-xl text-primary" />}
          subtitle={header.subtitle}
          title={header.title}
          description={header.description}
          align="center"
        />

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
              <div className="overflow-hidden h-56">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1500ms]"
                />
              </div>
              <div className="p-8 text-left relative">
                <div className="absolute -top-8 left-6 w-14 h-14 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-500">
                  <div className="text-3xl">{service.icon}</div>
                </div>

                <h3 className="mt-10 text-2xl font-bold text-gray-900">
                  {service.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mt-4 mb-6">
                  {service.description}
                </p>

                <div className="inline-flex items-center font-semibold text-primary">
                  {seeDetails}
                  <FiArrowRight className="ml-2 text-lg transform group-hover:translate-x-2 transition-transform duration-500" />
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
 