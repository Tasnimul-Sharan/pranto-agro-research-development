"use client";

import Image from "next/image";
import Slider from "react-slick";
import {
  FaFlask,
  FaLeaf,
  FaUniversity,
  FaHandsHelping,
  FaSeedling,
} from "react-icons/fa";

import SectionHeader from "./SectionHeader";
import { useSlickA11y } from "../Hooks/useSlickA11y";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function ResearchEducation() {
  const a11yRef = useSlickA11y();
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 900,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
    pauseOnHover: true,
  };

  const images = [
    "/research/research1.jpg",
    "/research/research2.jpg",
    "/research/research3.jpg",
  ];

  return (
    <section className="py-28 bg-gradient-to-br from-emerald-50 via-white to-emerald-100 relative overflow-hidden">
      <div className="absolute top-10 left-10 w-56 h-56 bg-emerald-200 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-green-200 rounded-full opacity-20 blur-3xl"></div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-0 relative z-10">
        <SectionHeader
          icon={<FaSeedling className="text-4xl text-green-600" />}
          subtitle="Research & Education"
          title="Pranto Agro Research & Development Initiatives"
          description="Pranto Agro is not just a tourism destination — it’s a living laboratory for innovation, sustainability, and knowledge-sharing in agriculture."
        />

        <div className="grid md:grid-cols-2 gap-14 items-start mt-14">
          <div>
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              Through research, experimentation, and collaboration, we aim to
              build a model of sustainable agriculture that empowers farmers,
              educates students, and fosters eco-friendly development.
            </p>

            <div className="bg-white border border-green-100 rounded-3xl shadow-sm hover:shadow-xl transition-all p-10">
              <h3 className="font-semibold text-green-800 mb-6 text-xl">
                Key Initiatives & Opportunities
              </h3>

              <ul className="space-y-4 text-gray-700 text-lg">
                <li className="flex items-start gap-4">
                  <FaLeaf className="text-green-600 mt-1 text-xl" />
                  Free support for agricultural students and researchers
                </li>
                <li className="flex items-start gap-4">
                  <FaFlask className="text-green-600 mt-1 text-xl" />
                  Land access for pilot experiments and field trials
                </li>
                <li className="flex items-start gap-4">
                  <FaHandsHelping className="text-green-600 mt-1 text-xl" />
                  Assistance in land preparation, planting, and harvesting
                </li>
                <li className="flex items-start gap-4">
                  <FaSeedling className="text-green-600 mt-1 text-xl" />
                  On-site lodging and meals for research teams
                </li>
                <li className="flex items-start gap-4">
                  <FaUniversity className="text-green-600 mt-1 text-xl" />
                  Partnerships with universities, colleges, and NGOs
                </li>
              </ul>
            </div>
          </div>

          <div
            ref={a11yRef}
            className="relative w-full md:h-[520px] h-72 rounded-2xl overflow-hidden border border-green-100 shadow-lg"
          >
            <Slider {...sliderSettings} className="h-full">
              {images.map((img, index) => (
                <div key={index} className="relative w-full md:h-[520px] h-72">
                  <Image
                    src={img}
                    alt={`Research Image ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </div>
    </section>
  );
}
