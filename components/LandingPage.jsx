"use client";
import { useEffect, useState } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaArrowLeft, FaArrowRight, FaLeaf } from "react-icons/fa";
import Button from "./Button";
import Image from "next/image";
import { useSlickA11y } from "../Hooks/useSlickA11y";
import { COTTAGE_HERO_IMAGE } from "@/data/galleryData.mjs";

const sliderData = [
  {
    image: "/slider/agro1.jpg",
    subtitle: "A Vision for Sustainable Bangladesh",
    title: "Pranto Agro Research & Development Initiatives",
    description:
      "Located in the heart of the Meghna River delta, Pranto Agro combines sustainable farming, research, and agro-tourism — offering visitors a unique opportunity to learn, explore, and experience rural innovation.",
    primaryButton: {
      text: "Learn More",
      srText: " about Pranto Agro Research & Development Initiatives",
      link: "/about",
    },
    secondaryButton: { text: "Contact Us", link: "/contact" },
  },
  {
    image: "/slider/agro2.jpg",
    subtitle: "Innovation in Agriculture",
    title: "Growing the Future, Sustainably",
    description:
      "Experience the harmony of modern science and nature. At Pranto Agro, we blend research, technology, and tradition to build a smarter, greener future for Bangladesh’s agriculture.",
    primaryButton: {
      text: "Discover More",
      srText: " about Pranto Agro",
      link: "/about",
    },
    secondaryButton: { text: "Our location", link: "/location" },
  },
  {
    image: "/slider/agro3.jpg",
    subtitle: "Environment & Sustainability",
    title: "A Greener Future for All",
    description:
      "We follow eco-friendly practices — organic composting, solar energy, rainwater harvesting, and biocontrol pest management — creating a sanctuary for both people and wildlife.",
    primaryButton: { text: "See Products", link: "/products" },
    secondaryButton: { text: "Book Now", link: "/book-now" },
  },
  {
    image: COTTAGE_HERO_IMAGE,
    subtitle: "Eco-Resort & Farm Stay",
    title: "Stay in Nature — Heritage Eco-Cottages at Pranto Resort",
    description:
      "Unwind on our tranquil Meghna River delta island in newly built twin eco-cottages — blending traditional Bengali artistry, private garden verandas, and modern ensuite comfort.",
    primaryButton: {
      text: "Book Your Stay",
      link: "/book-now?type=cottage#booking-form",
    },
    secondaryButton: {
      text: "Explore Agro-Tourism",
      link: "/category/agro-tourism-experience",
    },
  },
];

const LandingPage = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [visitedSlides, setVisitedSlides] = useState([0]);
  const a11yRef = useSlickA11y();

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisitedSlides((previous) =>
        previous.includes(1) ? previous : [...previous, 1],
      );
    }, 4500);
    return () => clearTimeout(timer);
  }, []);

  const settings = {
    dots: false,
    infinite: true,
    speed: 0,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    autoplay: true,
    autoplaySpeed: 7000,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    beforeChange: (_, next) => {
      setActiveIndex(next);
      const upcoming = (next + 1) % sliderData.length;
      setVisitedSlides((previous) => {
        const nextSet = new Set([...previous, next, upcoming]);
        return nextSet.size === previous.length ? previous : [...nextSet];
      });
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <div
      ref={a11yRef}
      className="hero-slider relative w-full overflow-hidden group bg-black"
    >
      <Slider {...settings}>
        {sliderData.map((slide, index) => {
          const isFirst = index === 0;
          const Heading = isFirst ? motion.h1 : motion.h2;

          return (
            <div key={slide.image} className="relative w-full md:py-96 py-60">
              <motion.div
                initial={{ scale: 1.2 }}
                animate={{ scale: 1 }}
                transition={{ duration: 5, ease: "easeOut" }}
                className="absolute inset-0"
              >
                {visitedSlides.includes(index) && (
                  <Image
                    src={slide.image}
                    alt=""
                    fill
                    sizes="100vw"
                    priority={isFirst}
                    fetchPriority={isFirst ? "high" : "low"}
                    className="object-cover object-center"
                  />
                )}
              </motion.div>

              <div className="absolute inset-0 bg-secondary bg-opacity-50" />

              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center text-white z-10 px-4"
                initial={isFirst ? false : "hidden"}
                animate={activeIndex === index ? "visible" : "hidden"}
                variants={{ visible: { transition: { staggerChildren: 0.3 } } }}
              >
                <motion.p
                  className="uppercase tracking-[0.3em] text-sm text-green-200 inline-flex items-center gap-3 border border-primary rounded-full px-4 py-1 bg-emerald-950/20 backdrop-blur-sm"
                  variants={textVariants}
                >
                  <FaLeaf className="text-primary text-sm" />
                  {slide.subtitle}
                </motion.p>

                <Heading
                  className="text-4xl md:text-6xl font-serif italic font-semibold leading-tight"
                  style={{ maxWidth: "900px" }}
                  variants={textVariants}
                >
                  {slide.title}
                </Heading>

                <motion.p
                  className="mt-3 text-base md:text-lg max-w-2xl text-gray-200"
                  variants={textVariants}
                >
                  {slide.description}
                </motion.p>

                <motion.div
                  className="mt-6 flex gap-4 flex-wrap"
                  variants={textVariants}
                >
                  {slide.primaryButton && (
                    <Button href={slide.primaryButton.link} variant="primary">
                      {slide.primaryButton.text}
                      {slide.primaryButton.srText && (
                        <span className="sr-only">
                          {slide.primaryButton.srText}
                        </span>
                      )}
                    </Button>
                  )}
                  {slide.secondaryButton && (
                    <Button href={slide.secondaryButton.link} variant="outline">
                      {slide.secondaryButton.text}
                    </Button>
                  )}
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
};

const PrevArrow = ({ onClick }) => (
  <button
    type="button"
    aria-label="Previous slide"
    className="absolute z-20 top-1/2 left-6 -translate-y-1/2 bg-primary text-white p-4 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-700"
    onClick={onClick}
  >
    <FaArrowLeft />
  </button>
);

const NextArrow = ({ onClick }) => (
  <button
    type="button"
    aria-label="Next slide"
    className="absolute z-20 top-1/2 right-6 -translate-y-1/2 bg-primary text-white p-4 rounded-full cursor-pointer opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-700"
    onClick={onClick}
  >
    <FaArrowRight />
  </button>
);

export default LandingPage;
