"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaSeedling,
  FaFish,
  FaTruck,
  FaUsers,
  FaRegPaperPlane,
  FaFirstOrder,
} from "react-icons/fa";
import { AiFillCheckCircle } from "react-icons/ai";
import { FiXCircle } from "react-icons/fi";
import SectionHeader from "./SectionHeader";

const WEB3FORMS_ACCESS_KEY = "0bd796bc-7d59-419f-b574-9f6fc5bdf102";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 transition duration-300 placeholder:text-gray-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10";

const productOptions = [
  {
    name: "Mango",
    variants: [
      "Himsagar (120 BDT/kg)",
      "Amrapali (80 BDT/kg)",
      "Alphonso (100 BDT/kg)",
      "BARI (100 BDT/kg)",
      "Miyazaki (150 BDT/kg)",
      "Deshi Sweet (60 BDT/kg)",
    ],
  },
  { name: "Rock Melon (Cantaloupe)" },
  { name: "Honeydew Melon" },
  { name: "Capsicum (Bell Peppers)" },
  { name: "Squash (Zucchini)" },
  { name: "Commercial Grapevines" },
  { name: "Tomatoes" },
  { name: "Green Chilli" },
  { name: "Radish" },
  { name: "Cauliflower" },
  { name: "Calabash (Lau)" },
  { name: "Cucumber" },
  { name: "Bean" },
  { name: "Flat Bean" },
  { name: "Sponge Gourd" },
  { name: "Cabbage" },
  { name: "Guava" },
  { name: "Papaya" },
  { name: "Lemon" },
  { name: "Kul Boroi (Jujube)" },
];

const bookingTypes = [
  {
    title: "Farm Visit",
    icon: FaSeedling,
  },
  {
    title: "Product Pre-Order",
    icon: FaTruck,
  },
  {
    title: "Fisheries Visit",
    icon: FaFish,
  },
  {
    title: "Educational / Corporate Tour",
    icon: FaUsers,
  },
];

export default function BookNowSection() {
  const [bookingType, setBookingType] = useState("Farm Visit");
  const [selectedVariant, setSelectedVariant] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const [selectedProducts, setSelectedProducts] = useState([]);

  const toggleProduct = (product) => {
    setSelectedProducts((prev) =>
      prev.includes(product)
        ? prev.filter((item) => item !== product)
        : [...prev, product],
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus(null);

    try {
      const form = new FormData(e.currentTarget);

      form.append("selected_products", selectedProducts.join(", "));
      form.append("selected_variant", selectedVariant);

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        e.target.reset();
        setSelectedProducts([]);
      } else {
        throw new Error("Submission failed");
      }
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);

      setTimeout(() => {
        setStatus(null);
      }, 5000);
    }
  };

  return (
    <section className="bg-gradient-to-b from-white via-primary/5 to-white py-20">
      <div className="custom-container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="mb-14 text-center"
        >
          {/* <span className="font-semibold uppercase tracking-[4px] text-primary">
            Book Now
          </span>

          <h2 className="mt-3 text-4xl font-bold text-secondary">
            Book Your Agro Experience
          </h2>

          <p className="mx-auto mt-4 max-w-3xl text-gray-500">
            Visit Pranto Agro, pre-order fresh produce, explore fisheries, or
            arrange educational and corporate agro tours directly from our
            website.
                  </p> */}

          <SectionHeader
            icon={<FaFirstOrder className="text-xl text-primary" />}
            subtitle="Book Now"
            title="Book Your Agro Experience"
            description="Visit Pranto Agro, pre-order fresh produce, explore fisheries, or arrange educational and corporate agro tours directly from our website."
          />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* LEFT SIDE */}
          <div className="rounded-[30px] bg-gradient-to-br from-[#214f2d] via-primary to-[#728329] p-8 text-white shadow-xl">
            <h3 className="text-3xl font-bold">Why Book With Us?</h3>

            <div className="mt-8 space-y-5">
              <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-md">
                Controlled Environment Agriculture (CEA)
              </div>

              <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-md">
                Fresh Farm-to-Table Produce
              </div>

              <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-md">
                Fisheries & Harvest Experience
              </div>

              <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-md">
                Educational Agro Tours
              </div>

              <div className="rounded-2xl bg-white/10 p-5 backdrop-blur-md">
                Wholesale & Commercial Supply
              </div>
            </div>
          </div>

          {/* FORM */}
          <div className="rounded-[30px] bg-white p-8 shadow-2xl shadow-primary/10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="hidden"
                name="access_key"
                value={WEB3FORMS_ACCESS_KEY}
              />

              <input
                type="hidden"
                name="subject"
                value="New Booking from Pranto Agro Website"
              />

              <div>
                <label className="mb-3 block text-sm font-semibold text-gray-700">
                  Select Booking Type
                </label>

                <div className="grid grid-cols-2 gap-4">
                  {bookingTypes.map((item) => {
                    const Icon = item.icon;

                    return (
                      <button
                        type="button"
                        key={item.title}
                        onClick={() => setBookingType(item.title)}
                        className={`rounded-2xl border p-4 text-left transition-all ${
                          bookingType === item.title
                            ? "border-primary bg-primary text-white"
                            : "border-gray-200"
                        }`}
                      >
                        <Icon className="mb-2 text-xl" />
                        <span className="text-sm font-medium">
                          {item.title}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  className={inputClass}
                  required
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Phone Number"
                  className={inputClass}
                  required
                />
              </div>

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className={inputClass}
                required
              />

              <input
                type="text"
                name="address"
                placeholder="Address / City"
                className={inputClass}
              />

              {/* Product Selection */}
              {(bookingType === "Product Pre-Order" ||
                bookingType === "Wholesale Purchase") && (
                <div>
                  <label className="mb-3 block text-sm font-semibold">
                    Select Products
                  </label>

                  <div className="grid grid-cols-1 gap-4 rounded-2xl border p-5 md:grid-cols-2">
                    {productOptions.map((product) => (
                      <div
                        key={product.name}
                        className="rounded-xl border border-gray-200 p-4"
                      >
                        <label className="flex items-center gap-3 text-sm font-medium">
                          <input
                            type="checkbox"
                            checked={selectedProducts.includes(product.name)}
                            onChange={() => toggleProduct(product.name)}
                          />

                          {product.name}
                        </label>

                        {/* Variant Selection */}
                        {selectedProducts.includes(product.name) &&
                          product.variants && (
                            <div className="mt-4">
                              <label className="mb-2 block text-xs font-semibold text-gray-500">
                                Select Variant
                              </label>

                              <select
                                className={inputClass}
                                value={selectedVariant}
                                onChange={(e) =>
                                  setSelectedVariant(e.target.value)
                                }
                              >
                                <option value="">Choose Variant</option>

                                {product.variants.map((variant) => (
                                  <option key={variant} value={variant}>
                                    {variant}
                                  </option>
                                ))}
                              </select>
                            </div>
                          )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Visit Details */}
              {/* <div className="grid gap-5 md:grid-cols-2">
                <input type="date" name="visit_date" className={inputClass} />

                <input type="time" name="visit_time" className={inputClass} />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="number"
                  name="visitors"
                  placeholder="No. of Visitors"
                  className={inputClass}
                />

                <input
                  type="text"
                  name="quantity"
                  placeholder="Quantity (KG/Ton)"
                  className={inputClass}
                />
              </div> */}

              {/* Visit Details */}
              {bookingType !== "Product Pre-Order" && (
                <>
                  <div className="grid gap-5 md:grid-cols-2">
                    <input
                      type="date"
                      name="visit_date"
                      className={inputClass}
                    />

                    <input
                      type="time"
                      name="visit_time"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <input
                      type="number"
                      name="visitors"
                      placeholder="No. of Visitors"
                      className={inputClass}
                    />
                  </div>
                </>
              )}

              {/* Quantity */}
              {bookingType === "Product Pre-Order" && (
                <input
                  type="text"
                  name="quantity"
                  placeholder="Quantity (KG/Ton)"
                  className={inputClass}
                />
              )}

              <textarea
                name="message"
                rows={5}
                placeholder="Additional Message"
                className={`${inputClass} resize-none`}
              />

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 font-semibold text-white transition duration-300 hover:bg-primary/90"
              >
                <FaRegPaperPlane />

                {loading ? "Submitting..." : "Book Now"}
              </button>

              {status === "success" && (
                <div className="flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-5 text-green-700">
                  <AiFillCheckCircle className="mt-1 text-2xl" />
                  <div>
                    <h4 className="font-semibold">
                      Thank You! Your Booking Request Has Been Received.
                    </h4>
                    <p className="mt-1 text-sm text-green-600">
                      We appreciate your interest in Pranto Agro. Our team will
                      review your request and get in touch with you soon.
                    </p>
                  </div>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5 text-red-700">
                  <FiXCircle className="mt-1 text-2xl" />
                  <div>
                    <h4 className="font-semibold">
                      Oops! Something Went Wrong.
                    </h4>
                    <p className="mt-1 text-sm text-red-600">
                      We couldn't submit your booking request. Please try again
                      or contact us directly.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
