"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { FiEye } from "react-icons/fi";
import Lightbox from "yet-another-react-lightbox";
import Thumbnails from "yet-another-react-lightbox/plugins/thumbnails";
import Captions from "yet-another-react-lightbox/plugins/captions";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import Fullscreen from "yet-another-react-lightbox/plugins/fullscreen";
import Slideshow from "yet-another-react-lightbox/plugins/slideshow";
import "yet-another-react-lightbox/styles.css";
import "yet-another-react-lightbox/plugins/thumbnails.css";
import { FaSeedling } from "react-icons/fa";
import SectionHeader from "./SectionHeader";
import Link from "next/link";

export default function Gallery() {
  const gallery = [
    {
      img: "/gallery/gallery1.jpg",
    },
    // {
    //   img: "/gallery/gallery2.jpg",
    // },
    // {
    //   img: "/gallery/gallery3.jpg",
    // },
    // {
    //   img: "/gallery/gallery4.jpg",
    // },
    // {
    //   img: "/gallery/gallery5.jpg",
    // },
    // {
    //   img: "/gallery/gallery6.jpg",
    // },
    // {
    //   img: "/gallery/gallery7.jpg",
    // },
    {
      img: "/gallery/gallery8.jpg",
    },
    {
      img: "/gallery/gallery9.jpg",
    },
    {
      img: "/gallery/gallery10.jpg",
    },
    {
      img: "/gallery/gallery11.jpg",
    },
    {
      img: "/gallery/gallery12.jpg",
    },
    // {
    //   img: "/gallery/gallery13.jpg",
    // },
    {
      img: "/gallery/gallery14.jpg",
    },
    // {
    //   img: "/gallery/gallery15.jpg",
    // },
    // {
    //   img: "/gallery/gallery16.jpg",
    // },
    // {
    //   img: "/gallery/gallery17.jpg",
    // },
    // {
    //   img: "/gallery/gallery18.jpg",
    // },
  ];

  const subtitle = "Our Works";
  const title = "Explore Our Gallery";

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleImageClick = (idx) => {
    setCurrentIndex(idx);
    setIsOpen(true);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    show: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <div className="custom-container mx-auto py-16">
      <SectionHeader
        icon={<FaSeedling className="text-3xl text-green-600" />}
        subtitle={subtitle}
        title={title}
        description="A curated collection of moments capturing the essence and beauty of our agricultural projects and initiatives."
      />

      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        {gallery.map((itemData, idx) => (
          <motion.div
            key={idx}
            variants={item}
            className="relative overflow-hidden rounded-md group cursor-pointer"
            onClick={() => handleImageClick(idx)}
          >
            <Image
              src={itemData.img}
              alt={itemData.title}
              width={1200}
              height={1200}
              className="w-full h-full object-cover transition-all transform duration-1000 ease-in group-hover:scale-125"
            />

            <div className="absolute inset-0 flex items-end justify-center p-4">
              <button
                className="opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0
                transition-all duration-500 ease-out bg-primary text-white px-6 py-4 rounded-md
                flex items-center gap-2"
              >
                <FiEye className="text-lg" />
                View Photo
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
      <div className="text-center mt-12">
        <Link
          href="/gallery"
          className="inline-block bg-primary hover:bg-primary/80 text-white px-8 py-4 rounded-md text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg"
        >
          See All Gallery
        </Link>
      </div>

      {isOpen && (
        <Lightbox
          open={isOpen}
          close={() => setIsOpen(false)}
          slides={gallery.map((g) => ({ src: g.img, description: g.title }))}
          index={currentIndex}
          plugins={[Thumbnails, Captions, Zoom, Fullscreen, Slideshow]}
          thumbnails={{ position: "bottom" }}
          captions={{ position: "below" }}
          zoom={{ maxZoomPixelRatio: 3, scrollToZoom: true }}
          slideshow={{ autoplay: false }}
        />
      )}
    </div>
  );
}
