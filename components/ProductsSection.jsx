"use client";

import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import { FaSeedling } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { useSlickA11y } from "../Hooks/useSlickA11y";

const NextArrow = ({ onClick, ariaLabel = "Next product" }) => (
  <button
    type="button"
    aria-label={ariaLabel}
    onClick={onClick}
    className="p-3 border border-primary rounded-full text-primary
    hover:bg-primary hover:text-white shadow-sm transition-all duration-500"
  >
    <FiArrowRight className="w-5 h-5" />
  </button>
);

const PrevArrow = ({ onClick, ariaLabel = "Previous product" }) => (
  <button
    type="button"
    aria-label={ariaLabel}
    onClick={onClick}
    className="p-3 border border-primary rounded-full text-primary
    hover:bg-primary hover:text-white shadow-sm transition-all duration-500"
  >
    <FiArrowLeft className="w-5 h-5" />
  </button>
);

const productsList = [
  {
    img: "/products/himsagor.jpg",
    title: "Himsagor Mango (High-Value Crop)",
    description:
      "Himsagor is a high-value crop known for its exceptional quality and market demand.",
  },
  {
    img: "/products/miyazaki.jpg",
    title: "Miyazaki Mango (High-Value Crop)",
    description:
      "Miyazaki mangoes are premium fruits cultivated with precision and care, offering a unique sweetness and texture that makes them highly sought after in both local and international markets.",
  },
  {
    img: "/products/amrapali.jpg",
    title: "Amrapali (Mango)",
    description:
      "Amrapali is a premium mango variety known for its exceptional taste and market demand.",
  },
  {
    img: "/products/rock-melon.jpg",
    title: "Rock Melon (Cantaloupe)",
    description:
      "Cultivation of premium rock melons using modern greenhouse technology for consistent quality, high yield, and export-ready sweetness throughout the year.",
  },
  {
    img: "/products/honeydew-melon.jpg",
    title: "Honeydew Melon",
    description:
      "Fresh, juicy honeydew melons grown under controlled environments — ensuring uniform ripening, superior taste, and extended shelf life for both local and export markets.",
  },
  {
    img: "/products/capsicum.jpg",
    title: "Capsicum (Bell Peppers)",
    description:
      "Vibrant and crispy bell peppers cultivated using organic practices — available in red, yellow, and green varieties with high vitamin content and great taste.",
  },
  {
    img: "/products/zucchini.jpg",
    title: "Squash (Zucchini)",
    description:
      "Fresh zucchini grown through sustainable irrigation and soil enrichment — ensuring soft texture, rich flavor, and excellent nutritional value.",
  },
  {
    img: "/products/grape.jpg",
    title: "Commercial Grapevines",
    description:
      "High-quality grapevines cultivated using advanced trellis systems for improved sunlight exposure, stronger yields, and sweet-tasting grapes ideal for fresh consumption.",
  },
  {
    img: "/products/tomato-1.jpg",
    title: "Tomatoes",
    description:
      "Bright red, juicy tomatoes grown organically throughout the year — known for their superior flavor, high lycopene content, and freshness.",
  },
  {
    img: "/products/calabash.jpg",
    title: "Calabash (Lau)",
    description:
      "Nutritious calabash gourds cultivated using eco-friendly methods — delivering tender texture and mild flavor, perfect for a variety of culinary dishes.",
  },
  {
    img: "/products/cucumber.jpg",
    title: "Cucumber",
    description:
      "Crisp and refreshing cucumbers grown with sustainable practices — ideal for salads and hydration, packed with vitamins and minerals.",
  },
  {
    img: "/products/watermelon.jpg",
    title: "Watermelon",
    description:
      "Sweet and juicy watermelons cultivated using advanced irrigation techniques — ensuring optimal sweetness, high water content, and a refreshing taste for hot climates.",
  },
  {
    img: "/products/guava.jpg",
    title: "Guava",
    description:
      "Tropical guavas grown organically to ensure rich flavor and high vitamin C content — perfect for fresh consumption and juicing.",
  },
  {
    img: "/products/radish.jpg",
    title: "Radish",
    description:
      "Crisp radishes cultivated using sustainable farming methods — delivering a peppery flavor and crunchy texture, ideal for salads and garnishes.",
  },
  {
    img: "/products/cabbage.jpg",
    title: "Cabbage",
    description:
      "Fresh cabbages grown with eco-friendly practices — ensuring dense heads, tender leaves, and rich nutritional value for various culinary uses.",
  },
  {
    img: "/products/cauli-flower.jpg",
    title: "Cauli flower",
    description:
      "Nutritious cauliflower cultivated using sustainable methods — providing firm heads and a mild flavor, perfect for roasting, steaming, and adding to various dishes.",
  },
  {
    img: "/products/green-chilli.jpg",
    title: "Green Chilli",
    description:
      "Spicy green chillies grown organically to ensure vibrant color and intense heat — ideal for enhancing the flavor of a wide range of dishes.",
  },
  {
    img: "/products/kol-boroi.jpg",
    title: "Kul Boroi (Jujube)",
    description:
      "Sweet and tangy kul boroi fruits cultivated using eco-friendly practices — rich in vitamins and antioxidants, perfect for fresh eating and traditional remedies.",
  },
  {
    img: "/products/yellow-water-melon.jpg",
    title: "Yellow Watermelon",
    description:
      "Sweet and juicy yellow watermelons cultivated using advanced irrigation techniques — ensuring optimal sweetness, high water content, and a refreshing taste for hot climates.",
  },
];

function windowIndices(start, total) {
  const indices = [];
  for (let offset = -1; offset <= 4; offset++) {
    indices.push((start + offset + total) % total);
  }
  return indices;
}

export default function ProductsSection() {
  const sliderRef = useRef(null);
  const a11yRef = useSlickA11y();
  const [nearViewport, setNearViewport] = useState(false);
  const [loadedIndices, setLoadedIndices] = useState(() =>
    windowIndices(0, productsList.length),
  );

  useEffect(() => {
    const el = a11yRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNearViewport(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setNearViewport(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [a11yRef]);

  const settings = {
    arrows: false,
    dots: false,
    infinite: true,
    autoplay: nearViewport,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    beforeChange: (_, next) => {
      setLoadedIndices((previous) => {
        const merged = new Set([
          ...previous,
          ...windowIndices(next, productsList.length),
        ]);
        return merged.size === previous.length ? previous : [...merged];
      });
    },
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="py-20 bg-gradient-to-tr from-primary/50 via-Secound_primary/50 relative overflow-hidden">
      <div ref={a11yRef} className="custom-container mx-auto">
        <SectionHeader
          subtitle="Products"
          title="Our Core Agro Products"
          description="At Pranto Agro, we combine innovation with sustainability — offering a range of products designed to enhance agricultural productivity, environmental health, and community well-being."
          icon={<FaSeedling />}
        />

        <Slider ref={sliderRef} {...settings} className="products-slider">
          {productsList.map((product, index) => (
            <motion.div
              key={product.img}
              className="h-full p-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: Math.min(index, 3) * 0.1 }}
            >
              <div
                className="group relative bg-white border border-border_color
                rounded-2xl overflow-hidden h-full flex flex-col
                transition-all transform duration-700"
              >
                <div className="relative h-96 overflow-hidden rounded-t-2xl bg-gray-100">
                  {nearViewport && loadedIndices.includes(index) && (
                    <Image
                      src={product.img}
                      alt={product.title}
                      fill
                      sizes="(max-width: 639px) 85vw, (max-width: 1023px) 45vw, (max-width: 1440px) 30vw, 440px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>

                <div className="p-6 flex flex-1 flex-col">
                  <h3 className="text-xl font-semibold text-secondary mb-3 group-hover:text-primary transition-colors transform duration-500">
                    {product.title}
                  </h3>
                  <p className="text-[#5b5b5b] text-sm leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="h-[2px] w-12 bg-gradient-to-r from-[#2e6b3f] to-[#c0a153] rounded-full group-hover:w-20 transition-all duration-500"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </Slider>

        <div className="flex justify-center mt-8 gap-8">
          <PrevArrow onClick={() => sliderRef.current?.slickPrev()} />
          <NextArrow onClick={() => sliderRef.current?.slickNext()} />
        </div>
      </div>
    </section>
  );
}
