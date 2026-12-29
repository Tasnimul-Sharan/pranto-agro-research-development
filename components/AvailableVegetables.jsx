"use client";

import Slider from "react-slick";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { useRef } from "react";
import SectionHeader from "./SectionHeader";
import { FaLeaf } from "react-icons/fa";
import { preOrderLink, preOrderProducts } from "@/data/preOrderProducts.mjs";
import { useSlickA11y } from "../Hooks/useSlickA11y";

const NextArrow = ({ onClick }) => (
  <button
    type="button"
    aria-label="Next vegetable"
    onClick={onClick}
    className="p-3 border border-primary rounded-full text-primary hover:bg-primary hover:text-white transition"
  >
    <FiArrowRight />
  </button>
);

const PrevArrow = ({ onClick }) => (
  <button
    type="button"
    aria-label="Previous vegetable"
    onClick={onClick}
    className="p-3 border border-primary rounded-full text-primary hover:bg-primary hover:text-white transition"
  >
    <FiArrowLeft />
  </button>
);

export default function AvailableVegetables() {
  const sliderRef = useRef(null);
  const a11yRef = useSlickA11y();

  const settings = {
    arrows: false,
    infinite: true,
    autoplay: true,
    speed: 700,
    autoplaySpeed: 3500,
    slidesToShow: 3,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="py-24 bg-gradient-to-tr from-primary/50 via-Secound_primary/50 relative overflow-hidden">
      <div ref={a11yRef} className="custom-container mx-auto">
        <SectionHeader
          subtitle={"Fresh from our farm to your table"}
          title={"Available Vegetables"}
          description={"Discover the freshest produce directly from our farm"}
          icon={<FaLeaf />}
          align="center"
        />

        <Slider ref={sliderRef} {...settings}>
          {preOrderProducts.map((veg) => (
            <motion.div
              key={veg.id}
              className="px-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative h-[420px] rounded-2xl overflow-hidden group">
                <Image
                  src={veg.image}
                  alt={veg.name}
                  fill
                  sizes="(max-width: 639px) 85vw, (max-width: 1023px) 45vw, (max-width: 1440px) 30vw, 440px"
                  className="object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-soft_black via-soft_black/30 to-transparent"></div>

                <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
                  <h3 className="text-white text-2xl font-semibold">
                    {veg.name}
                  </h3>

                  <Link
                    href={preOrderLink(veg)}
                    prefetch={false}
                    aria-label={"Pre Order " + veg.name}
                    className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-Secound_primary hover:text-secondary transition-all duration-500"
                  >
                    Pre Order
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </Slider>

        <div className="flex justify-center gap-6 mt-12">
          <PrevArrow onClick={() => sliderRef.current?.slickPrev()} />
          <NextArrow onClick={() => sliderRef.current?.slickNext()} />
        </div>
      </div>
    </section>
  );
}
