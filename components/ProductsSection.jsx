// "use client";

// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { motion } from "framer-motion";
// import { useState } from "react";
// import SectionHeader from "./SectionHeader";
// import { FaArrowLeft, FaArrowRight, FaSeedling } from "react-icons/fa";
// import next from "next";
// import { t } from "i18next";
// import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
// // import { a } from "framer-motion/dist/types.d-B_QPEvFK";

// export default function ProductsSection() {
//   const productsData = {
//     productsHeader: {
//       subtitle: "Products",
//       title: "Our Core Agro Products",
//       description:
//         "At Pranto Agro, we combine innovation with sustainability — offering a range of products designed to enhance agricultural productivity, environmental health, and community well-being.",
//     },
//     products: [
//       {
//         img: "/products/rock-melon.jpg",
//         title: "Rock Melon (Cantaloupe)",
//         description:
//           "Cultivation of premium rock melons using modern greenhouse technology for consistent quality, high yield, and export-ready sweetness throughout the year.",
//       },
//       {
//         img: "/products/honeydew-melon.jpg",
//         title: "Honeydew Melon",
//         description:
//           "Fresh, juicy honeydew melons grown under controlled environments — ensuring uniform ripening, superior taste, and extended shelf life for both local and export markets.",
//       },
//       {
//         img: "/products/capsicum.jpg",
//         title: "Capsicum (Bell Peppers)",
//         description:
//           "Vibrant and crispy bell peppers cultivated using organic practices — available in red, yellow, and green varieties with high vitamin content and great taste.",
//       },
//       {
//         img: "/products/zucchini.jpg",
//         title: "Squash (Zucchini)",
//         description:
//           "Fresh zucchini grown through sustainable irrigation and soil enrichment — ensuring soft texture, rich flavor, and excellent nutritional value.",
//       },
//       {
//         img: "/products/grapevine.jpg",
//         title: "Commercial Grapevines",
//         description:
//           "High-quality grapevines cultivated using advanced trellis systems for improved sunlight exposure, stronger yields, and sweet-tasting grapes ideal for fresh consumption.",
//       },
//       {
//         img: "/products/tomato.jpg",
//         title: "Tomatoes",
//         description:
//           "Bright red, juicy tomatoes grown organically throughout the year — known for their superior flavor, high lycopene content, and freshness.",
//       },
//     ],
//   };

//   const [activeIndex, setActiveIndex] = useState(0);

//   const settings = {
//     dots: false,
//     infinite: true,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     pauseOnHover: false,
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     responsive: [
//       { breakpoint: 1024, settings: { slidesToShow: 2 } },
//       { breakpoint: 640, settings: { slidesToShow: 1 } },
//     ],
//     beforeChange: (_, next) => setActiveIndex(next),
//   };

//   return (
//     <section className="py-20 bg-gray-50">
//       <div className="custom-container mx-auto px-4">
//         {/* Section Header */}
//         <SectionHeader
//           subtitle={productsData.productsHeader.subtitle}
//           title={productsData.productsHeader.title}
//           description={productsData.productsHeader.description}
//           icon={<FaSeedling />}
//           align="left"
//         />

//         {/* Slider Navigation */}
//         <Slider {...settings}>
//           {productsData.products.map((product, index) => (
// <motion.div
//   key={index}
//   className="p-4 overflow-hidden"
//   initial={{ opacity: 0, y: 50 }}
//   whileInView={{ opacity: 1, y: 0 }}
//   viewport={{ amount: 0.3 }}
//   transition={{ duration: 0.5, delay: index * 0.1 }}
// >
//               <div className="bg-white p-6 rounded-md border border-border_color hover:shadow-lg transition duration-600">
//                 <img
//                   src={product.img}
//                   alt={product.title}
//                   className="w-full h-60 object-cover rounded-md mb-4"
//                 />
//                 <h3 className="text-xl font-semibold text-secondary mb-2">
//                   {product.title}
//                 </h3>
//                 <p className="text-secondary_two text-left text-sm">
//                   {product.description}
//                 </p>
//               </div>
//             </motion.div>
//           ))}
//         </Slider>

//         {/* import { FaArrowLeft, FaArrowRight } from "react-icons/fa"; */}

//         <div className="flex justify-center mb-10 gap-4">
//           <button
//             onClick={() => document.querySelector(".slick-prev")?.click()}
//             className="p-3 border border-primary rounded-full text-primary hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center"
//           >
//             <FiArrowLeft className="w-4 h-4" />
//           </button>

//           <button
//             onClick={() => document.querySelector(".slick-next")?.click()}
//             className="p-3 border border-primary rounded-full text-primary hover:bg-primary hover:text-white transition-all duration-300 flex items-center justify-center"
//           >
//             <FiArrowRight className="w-4 h-4" />
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";
import { useState } from "react";
import SectionHeader from "./SectionHeader";
import { FaSeedling } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

export default function ProductsSection() {
  const productsData = {
    productsHeader: {
      subtitle: "Products",
      title: "Our Core Agro Products",
      description:
        "At Pranto Agro, we combine innovation with sustainability — offering a range of products designed to enhance agricultural productivity, environmental health, and community well-being.",
    },
    products: [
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
        img: "/products/tomato.jpg",
        title: "Tomatoes",
        description:
          "Bright red, juicy tomatoes grown organically throughout the year — known for their superior flavor, high lycopene content, and freshness.",
      },
    ],
  };

  const [activeIndex, setActiveIndex] = useState(0);

  const settings = {
    dots: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    speed: 700,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
    beforeChange: (_, next) => setActiveIndex(next),
  };

  return (
    <section className="py-20 bg-[#fafafa] relative overflow-hidden">
      <div className="custom-container mx-auto px-4">
        <SectionHeader
          subtitle={productsData.productsHeader.subtitle}
          title={productsData.productsHeader.title}
          description={productsData.productsHeader.description}
          icon={<FaSeedling />}
          align="left"
        />

        <Slider {...settings}>
          {productsData.products.map((product, index) => (
            <motion.div
              key={index}
              className="p-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div
                className="group relative bg-white border border-[#e4e4e4] 
                rounded-2xl overflow-hidden shadow-sm hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)] 
                transition-all duration-700"
              >
                <div className="overflow-hidden rounded-t-2xl">
                  <img
                    src={product.img}
                    alt={product.title}
                    className="w-full h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#1a3b25] mb-3 group-hover:text-[#2e6b3f] transition-colors">
                    {product.title}
                  </h3>
                  <p className="text-[#5b5b5b] text-sm leading-relaxed">
                    {product.description}
                  </p>

                  {/* Accent Line */}
                  <div className="mt-4 h-[2px] w-12 bg-gradient-to-r from-[#2e6b3f] to-[#c0a153] rounded-full group-hover:w-20 transition-all duration-500"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </Slider>

        {/* Navigation Arrows */}
        <div className="flex justify-center mt-10 gap-6">
          <button
            onClick={() => document.querySelector(".slick-prev")?.click()}
            className="p-3 border border-[#c0a153] rounded-full text-[#c0a153] 
            hover:bg-[#c0a153] hover:text-white shadow-sm transition-all duration-300"
          >
            <FiArrowLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => document.querySelector(".slick-next")?.click()}
            className="p-3 border border-[#c0a153] rounded-full text-[#c0a153] 
            hover:bg-[#c0a153] hover:text-white shadow-sm transition-all duration-300"
          >
            <FiArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
