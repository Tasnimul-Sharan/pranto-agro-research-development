// "use client";

// import Slider from "react-slick";
// import { motion } from "framer-motion";
// import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
// import { useRef } from "react";
// import SectionHeader from "./SectionHeader";
// import { FaLeaf } from "react-icons/fa";

// const vegetables = [
//   { name: "Lettuce", img: "/products/lettuce.jpeg" },
//   { name: "Tomato", img: "/products/tomato.jpeg" },
//   { name: "Cucumber", img: "/products/cucumber.jpg" },
// ];

// const NextArrow = ({ onClick }) => (
//   <button
//     onClick={onClick}
//     className="p-3 border border-primary rounded-full text-primary hover:bg-primary hover:text-white transition"
//   >
//     <FiArrowRight />
//   </button>
// );

// const PrevArrow = ({ onClick }) => (
//   <button
//     onClick={onClick}
//     className="p-3 border border-primary rounded-full text-primary hover:bg-primary hover:text-white transition"
//   >
//     <FiArrowLeft />
//   </button>
// );

// export default function AvailableVegetables() {
//   const sliderRef = useRef(null);

//   const settings = {
//     arrows: false,
//     infinite: true,
//     autoplay: true,
//     speed: 700,
//     autoplaySpeed: 3500,
//     slidesToShow: 3,
//     responsive: [
//       { breakpoint: 1024, settings: { slidesToShow: 2 } },
//       { breakpoint: 640, settings: { slidesToShow: 1 } },
//     ],
//   };

//   const googleForm = "https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform";

//   return (
//     <section className="py-24 bg-gradient-to-tr from-primary/50 via-Secound_primary/50 relative overflow-hidden">
//       <div className="custom-container mx-auto">
//         <SectionHeader
//           subtitle={"Fresh from our farm to your table"}
//           title={"Available Vegetables"}
//           description={"Discover the freshest produce directly from our farm"}
//           icon={<FaLeaf />}
//           align="center"
//         />
//         <Slider ref={sliderRef} {...settings}>
//           {vegetables.map((veg, index) => (
//             <motion.div
//               key={index}
//               className="px-4"
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6 }}
//             >
//               <div className="relative h-[420px] rounded-2xl overflow-hidden group">
//                 {/* Image */}
//                 <img
//                   src={veg.img}
//                   alt={veg.name}
//                   className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
//                 />

//                 {/* Overlay */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-soft_black via-soft_black/30 to-transparent"></div>

//                 {/* Content */}
//                 <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
//                   <h3 className="text-white text-2xl font-semibold">
//                     {veg.name}
//                   </h3>

//                   <a
//                     href={googleForm}
//                     target="_blank"
//                     className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-Secound_primary hover:text-secondary transition-all transform duration-500"
//                   >
//                     Pre Order
//                   </a>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </Slider>

//         {/* Navigation */}
//         <div className="flex justify-center gap-6 mt-12">
//           <PrevArrow onClick={() => sliderRef.current?.slickPrev()} />
//           <NextArrow onClick={() => sliderRef.current?.slickNext()} />
//         </div>
//       </div>
//     </section>
//   );
// }

// "use client";

// import Slider from "react-slick";
// import { motion } from "framer-motion";
// import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
// import { useRef } from "react";
// import SectionHeader from "./SectionHeader";
// import { FaLeaf } from "react-icons/fa";

// const vegetables = [
//   { name: "Lettuce", img: "/products/lettuce.jpeg" },
//   { name: "Tomato", img: "/products/tomato.jpeg" },
//   { name: "Cucumber", img: "/products/cucumber.jpg" },
// ];

// const NextArrow = ({ onClick }) => (
//   <button
//     onClick={onClick}
//     className="p-3 border border-primary rounded-full text-primary hover:bg-primary hover:text-white transition"
//   >
//     <FiArrowRight />
//   </button>
// );

// const PrevArrow = ({ onClick }) => (
//   <button
//     onClick={onClick}
//     className="p-3 border border-primary rounded-full text-primary hover:bg-primary hover:text-white transition"
//   >
//     <FiArrowLeft />
//   </button>
// );

// export default function AvailableVegetables() {
//   const sliderRef = useRef(null);

//   const settings = {
//     arrows: false,
//     infinite: true,
//     autoplay: true,
//     speed: 700,
//     autoplaySpeed: 3500,
//     slidesToShow: 3,
//     responsive: [
//       { breakpoint: 1024, settings: { slidesToShow: 2 } },
//       { breakpoint: 640, settings: { slidesToShow: 1 } },
//     ],
//   };

//   const handlePreOrder = () => {
//     alert(
//       "Pre-Order form is currently under development. It will be available soon.",
//     );
//   };

//   return (
//     <section className="py-24 bg-gradient-to-tr from-primary/50 via-Secound_primary/50 relative overflow-hidden">
//       <div className="custom-container mx-auto">
//         <SectionHeader
//           subtitle={"Fresh from our farm to your table"}
//           title={"Available Vegetables"}
//           description={"Discover the freshest produce directly from our farm"}
//           icon={<FaLeaf />}
//           align="center"
//         />

//         <Slider ref={sliderRef} {...settings}>
//           {vegetables.map((veg, index) => (
//             <motion.div
//               key={index}
//               className="px-4"
//               initial={{ opacity: 0, y: 50 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               viewport={{ once: true }}
//               transition={{ duration: 0.6 }}
//             >
//               <div className="relative h-[420px] rounded-2xl overflow-hidden group">
//                 {/* Image */}
//                 <img
//                   src={veg.img}
//                   alt={veg.name}
//                   className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
//                 />

//                 {/* Overlay */}
//                 <div className="absolute inset-0 bg-gradient-to-t from-soft_black via-soft_black/30 to-transparent"></div>

//                 {/* Content */}
//                 <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
//                   <h3 className="text-white text-2xl font-semibold">
//                     {veg.name}
//                   </h3>

//                   <button
//                     onClick={handlePreOrder}
//                     className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-Secound_primary hover:text-secondary transition-all duration-500"
//                   >
//                     Pre Order
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           ))}
//         </Slider>

//         {/* Navigation */}
//         <div className="flex justify-center gap-6 mt-12">
//           <PrevArrow onClick={() => sliderRef.current?.slickPrev()} />
//           <NextArrow onClick={() => sliderRef.current?.slickNext()} />
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import Slider from "react-slick";
import { motion, AnimatePresence } from "framer-motion";
import { FiArrowLeft, FiArrowRight, FiX } from "react-icons/fi";
import { useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import { FaLeaf } from "react-icons/fa";

const vegetables = [
  { name: "Lettuce", img: "/products/lettuce.jpeg" },
  { name: "Tomato", img: "/products/tomato.jpeg" },
  { name: "Cucumber", img: "/products/cucumber.jpg" },
];

const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="p-3 border border-primary rounded-full text-primary hover:bg-primary hover:text-white transition"
  >
    <FiArrowRight />
  </button>
);

const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="p-3 border border-primary rounded-full text-primary hover:bg-primary hover:text-white transition"
  >
    <FiArrowLeft />
  </button>
);

export default function AvailableVegetables() {
  const sliderRef = useRef(null);
  const [showModal, setShowModal] = useState(false);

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
      <div className="custom-container mx-auto">
        <SectionHeader
          subtitle={"Fresh from our farm to your table"}
          title={"Available Vegetables"}
          description={"Discover the freshest produce directly from our farm"}
          icon={<FaLeaf />}
          align="center"
        />

        <Slider ref={sliderRef} {...settings}>
          {vegetables.map((veg, index) => (
            <motion.div
              key={index}
              className="px-4"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative h-[420px] rounded-2xl overflow-hidden group">
                {/* Image */}
                <img
                  src={veg.img}
                  alt={veg.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition duration-700"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-soft_black via-soft_black/30 to-transparent"></div>

                {/* Content */}
                <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
                  <h3 className="text-white text-2xl font-semibold">
                    {veg.name}
                  </h3>

                  <button
                    onClick={() => setShowModal(true)}
                    className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-Secound_primary hover:text-secondary transition-all duration-500"
                  >
                    Pre Order
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </Slider>

        {/* Navigation */}
        <div className="flex justify-center gap-6 mt-12">
          <PrevArrow onClick={() => sliderRef.current?.slickPrev()} />
          <NextArrow onClick={() => sliderRef.current?.slickNext()} />
        </div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 flex items-center justify-center bg-black/40 z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-8 text-center relative"
            >
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-black"
              >
                <FiX size={20} />
              </button>

              <div className="text-primary text-4xl mb-4 flex justify-center">
                <FaLeaf />
              </div>

              <h3 className="text-xl font-semibold mb-2">
                Pre-Order Opening Soon
              </h3>

              <p className="text-gray-600 text-sm mb-6">
                Our online pre-order form is currently under development. It
                will be available very soon. Stay tuned!
              </p>

              <button
                onClick={() => setShowModal(false)}
                className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-Secound_primary transition"
              >
                Okay
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
