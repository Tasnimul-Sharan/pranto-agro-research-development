// "use client";
// import Image from "next/image";
// import { FiMail, FiMapPin, FiPhoneCall } from "react-icons/fi";
// import { FaRegPaperPlane } from "react-icons/fa";
// import { AiFillCheckCircle } from "react-icons/ai";
// import { FiXCircle } from "react-icons/fi";
// import { useRef, useState } from "react";
// import { motion } from "framer-motion";

// export default function ContactSection() {
//   const buttonRef = useRef(null);

//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });
//   const [status, setStatus] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData((prev) => ({
//       ...prev,
//       [e.target.name]: e.target.value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setStatus(null);

//     try {
//       const form = new FormData();
//       Object.entries(formData).forEach(([key, value]) =>
//         form.append(key, value)
//       );

//       const res = await fetch("https://formspree.io/f/xpwlnqjv", {
//         method: "POST",
//         headers: { Accept: "application/json" },
//         body: form,
//       });

//       if (res.ok) {
//         setStatus("success");
//         setFormData({
//           name: "",
//           email: "",
//           phone: "",
//           message: "",
//         });
//       } else {
//         throw new Error("Submission failed");
//       }
//     } catch (err) {
//       setStatus("error");
//     } finally {
//       setLoading(false);
//       setTimeout(() => setStatus(null), 6000);
//     }
//   };

//   return (
//     <section className="relative py-20 bg-primary/5">
//       <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
//         {/* Left side with animation */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, ease: "easeOut" }}
//           viewport={{ once: true }}
//           className="flex flex-col justify-between rounded"
//         >
//           <div>
//             <p className="uppercase text-primary tracking-[0.15em] mb-3 font-medium">
//               How to Visit
//             </p>
//             <h2 className="md:text-4xl text-3xl font-bold text-secondary mb-4 leading-snug">
//               Visit <span className="text-primary">Pranto Agro</span> <br /> or
//               contact us anytime
//             </h2>
//             <p className="text-gray-500 mb-10 max-w-md">
//               We welcome visitors to our agro village in Meghna Upazila, Comilla
//               District. You can reach us directly or book a visit online or at
//               our Dhaka liaison office.
//             </p>
//           </div>

//           <div className="bg-primary/90 rounded-lg p-8 text-white relative overflow-hidden">
//             <div className="space-y-6">
//               <div className="flex items-start gap-4">
//                 <div className="text-white bg-primary p-3 rounded-full text-xl">
//                   <FiMapPin />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold">Address</h4>
//                   <p className="text-sm opacity-90">
//                     Horipur Village, Meghna Upazila, Comilla District,
//                     Bangladesh
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4">
//                 <div className="text-white bg-primary p-3 rounded-full text-xl">
//                   <FiPhoneCall />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold">Phone</h4>
//                   <p className="text-sm opacity-90">
//                     +88 01324-711849, +88 01324-711846
//                   </p>
//                   <p className="text-sm opacity-90">
//                     +88 01324-412968, +88 01318-202066
//                   </p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4">
//                 <div className="text-white bg-primary p-3 rounded-full text-xl">
//                   <FiMail />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold">Email</h4>
//                   <p className="text-sm opacity-90">info@prantoagro.com</p>
//                 </div>
//               </div>

//               <div className="flex items-start gap-4">
//                 <div className="text-white bg-primary p-3 rounded-full text-xl">
//                   <FaRegPaperPlane />
//                 </div>
//                 <div>
//                   <h4 className="font-semibold">Website & Booking</h4>
//                   <p className="text-sm opacity-90">
//                     <a
//                       href="https://www.prantoardi.com/"
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="underline hover:text-green-200"
//                     >
//                       https://www.prantoardi.com/
//                     </a>
//                     <br />
//                     Bookings available online, via phone, or at our Dhaka
//                     liaison office.
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </motion.div>

//         {/* Right side (form) remains same */}
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
//           viewport={{ once: true }}
//           className="bg-white border rounded-lg px-6 py-12 flex flex-col justify-between"
//         >
//           <form onSubmit={handleSubmit} className="space-y-6 flex-1">
//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <div>
//                 <label className="block text-sm font-medium mb-2">Name</label>
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="Full Name"
//                   className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none"
//                   required
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium mb-2">Phone</label>
//                 <input
//                   type="text"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="Phone Number"
//                   className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none"
//                   required
//                 />
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-medium mb-2">
//                 Email address
//               </label>
//               <input
//                 type="email"
//                 name="email"
//                 value={formData.email}
//                 onChange={handleChange}
//                 placeholder="Email Address"
//                 className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium mb-2">
//                 Your message*
//               </label>
//               <textarea
//                 name="message"
//                 value={formData.message}
//                 onChange={handleChange}
//                 placeholder="Your Message"
//                 rows={4}
//                 className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none"
//                 required
//               />
//             </div>
//             <button
//               ref={buttonRef}
//               type="submit"
//               disabled={loading}
//               className="bg-primary hover:bg-primary/80 text-white font-semibold rounded-md px-6 py-3 w-full transition-all transform duration-500 flex items-center justify-center gap-2"
//             >
//               <FaRegPaperPlane className="text-lg" />
//               {loading ? "Sending..." : "Send Message"}
//             </button>
//           </form>
//         </motion.div>
//       </div>

//       {/* Success / Error Messages */}
//       {status === "success" && (
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="mt-6 flex items-center gap-2 p-4 bg-green-100 border border-green-400 text-green-700 rounded-md transition-all max-w-2xl mx-auto"
//         >
//           <AiFillCheckCircle className="w-5 h-5" />
//           <span>Your message has been sent successfully!</span>
//         </motion.div>
//       )}

//       {status === "error" && (
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="mt-6 flex items-center gap-2 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md transition-all max-w-2xl mx-auto"
//         >
//           <FiXCircle className="w-5 h-5" />
//           <span>Oops! Something went wrong. Please try again.</span>
//         </motion.div>
//       )}
//     </section>
//   );
// }

"use client";
import Image from "next/image";
import { FiMail, FiMapPin, FiPhoneCall } from "react-icons/fi";
import { FaRegPaperPlane, FaSeedling } from "react-icons/fa";
import { AiFillCheckCircle } from "react-icons/ai";
import { FiXCircle } from "react-icons/fi";
import { useRef, useState } from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
  const buttonRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) =>
        form.append(key, value)
      );

      const res = await fetch("https://formspree.io/f/xpwlnqjv", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: form,
      });

      if (res.ok) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        throw new Error("Submission failed");
      }
    } catch (err) {
      setStatus("error");
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(null), 6000);
    }
  };

  return (
    <section className="relative py-20 bg-primary/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
        {/* Left side */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex flex-col justify-between rounded-lg bg-white h-full shadow-sm p-8"
        >
          <div>
            <div className="flex items-center gap-2 border-2 border-primary text-primary w-max mb-4 px-5 py-2 rounded-full bg-white shadow-sm hover:shadow-md transition">
              <span className="text-xl">
                <FaSeedling className="text-primary" />
              </span>
              <p className="uppercase tracking-[0.2em] text-sm font-semibold">
                How to Visit
              </p>
            </div>
            <h2 className="md:text-4xl text-3xl font-bold text-secondary mb-4 leading-snug">
              Visit <span className="text-primary">Pranto Agro</span> <br /> or
              contact us anytime
            </h2>
            <p className="text-gray-500 mb-10 max-w-md">
              We welcome visitors to our agro village in Meghna Upazila, Comilla
              District. You can reach us directly or book a visit online or at
              our Dhaka liaison office.
            </p>
          </div>

          <div className="bg-primary/90 rounded-lg p-8 text-white relative overflow-hidden">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="text-white bg-primary p-3 rounded-full text-xl">
                  <FiMapPin />
                </div>
                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p className="text-sm opacity-90">
                    Horipur Village, Meghna Upazila, Comilla District,
                    Bangladesh
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-white bg-primary p-3 rounded-full text-xl">
                  <FiPhoneCall />
                </div>
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p className="text-sm opacity-90">
                    +88 01324-711849, +88 01324-711846
                  </p>
                  <p className="text-sm opacity-90">
                    +88 01324-412968, +88 01318-202066
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-white bg-primary p-3 rounded-full text-xl">
                  <FiMail />
                </div>
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p className="text-sm opacity-90">info@prantoagro.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="text-white bg-primary p-3 rounded-full text-xl">
                  <FaRegPaperPlane />
                </div>
                <div>
                  <h4 className="font-semibold">Website & Booking</h4>
                  <p className="text-sm opacity-90">
                    <a
                      href="https://www.prantoardi.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-green-200"
                    >
                      https://www.prantoardi.com/
                    </a>
                    <br />
                    Bookings available online, via phone, or at our Dhaka
                    liaison office.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right side (form) */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white border rounded-lg px-6 py-12 flex flex-col justify-between h-full shadow-sm"
        >
          <form
            onSubmit={handleSubmit}
            className="space-y-6 flex-1 flex flex-col"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">
                Email address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none"
                required
              />
            </div>
            <div className="flex-1 mb-4">
              <label className="block text-sm font-medium mb-2">
                Your message*
              </label>
              {/* <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows={4}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none h-full min-h-[150px] resize-none"
                required
              /> */}
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows={4}
                className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none h-full min-h-[150px] resize-none mb-5"
                required
              />
            </div>

            <button
              ref={buttonRef}
              type="submit"
              disabled={loading}
              className="bg-primary hover:bg-primary/80 text-white font-semibold rounded-md px-6 py-3 w-full transition-all transform duration-500 flex items-center justify-center gap-2"
            >
              <FaRegPaperPlane className="text-lg" />
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </motion.div>
      </div>

      {/* Success / Error messages */}
      {status === "success" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 flex items-center gap-2 p-4 bg-green-100 border border-green-400 text-green-700 rounded-md transition-all max-w-2xl mx-auto"
        >
          <AiFillCheckCircle className="w-5 h-5" />
          <span>Your message has been sent successfully!</span>
        </motion.div>
      )}

      {status === "error" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 flex items-center gap-2 p-4 bg-red-100 border border-red-400 text-red-700 rounded-md transition-all max-w-2xl mx-auto"
        >
          <FiXCircle className="w-5 h-5" />
          <span>Oops! Something went wrong. Please try again.</span>
        </motion.div>
      )}
    </section>
  );
}
