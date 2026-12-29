"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useRouter } from "next/router";
import { motion } from "framer-motion";
import {
  FaHome,
  FaSeedling,
  FaFish,
  FaTruck,
  FaUsers,
  FaRegPaperPlane,
  FaFirstOrder,
} from "react-icons/fa";
import { FiEye, FiXCircle } from "react-icons/fi";
import { AiFillCheckCircle } from "react-icons/ai";
import SectionHeader from "./SectionHeader";
import { getPreOrderProduct } from "@/data/preOrderProducts.mjs";
import { cottagePhotos, cottagePhotosById } from "@/data/galleryData.mjs";

const LightboxModal = dynamic(() => import("./LightboxModal"), { ssr: false });

const WEB3FORMS_ACCESS_KEY = "0bd796bc-7d59-419f-b574-9f6fc5bdf102";

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 transition duration-300 placeholder:text-gray-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10";

const cottageStayType = "Cottage / Resort Stay";
const preOrderType = "Product Pre-Order";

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
  { name: getPreOrderProduct("tomato").bookingName },
  { name: "Green Chilli" },
  { name: "Radish" },
  { name: "Cauliflower" },
  { name: "Calabash (Lau)" },
  { name: getPreOrderProduct("cucumber").bookingName },
  { name: getPreOrderProduct("lettuce").bookingName },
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
    title: cottageStayType,
    badge: "New Eco-Cottages",
    icon: FaHome,
    featured: true,
  },
  {
    title: "Farm Visit",
    icon: FaSeedling,
  },
  {
    title: preOrderType,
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

const PREVIEW_PHOTOS = [
  {
    photo: cottagePhotosById.exteriorFront,
    slideIndex: cottagePhotos.indexOf(cottagePhotosById.exteriorFront),
  },
  {
    photo: cottagePhotosById.bedroom1,
    slideIndex: cottagePhotos.indexOf(cottagePhotosById.bedroom1),
  },
  {
    photo: cottagePhotosById.washroom,
    slideIndex: cottagePhotos.indexOf(cottagePhotosById.washroom),
  },
];

export default function BookNowSection() {
  const router = useRouter();
  const product = router.isReady
    ? getPreOrderProduct(router.query.product)
    : undefined;
  const preferCottage = router.isReady && router.query.type === "cottage";

  return (
    <BookingSection
      key={`${product?.id ?? "none"}-${preferCottage ? "cottage" : "default"}`}
      product={product}
      preferCottage={preferCottage}
    />
  );
}

function BookingSection({ product, preferCottage }) {
  const [bookingType, setBookingType] = useState(
    product ? preOrderType : preferCottage ? cottageStayType : "Farm Visit",
  );
  const [selectedVariant, setSelectedVariant] = useState("");
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(-1);

  const [selectedProducts, setSelectedProducts] = useState(
    product ? [product.bookingName] : [],
  );
  const [productError, setProductError] = useState(false);

  const today = new Date().toISOString().slice(0, 10);

  const toggleProduct = (item) => {
    setProductError(false);
    setSelectedProducts((prev) =>
      prev.includes(item)
        ? prev.filter((entry) => entry !== item)
        : [...prev, item],
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formElement = e.currentTarget;

    if (bookingType === preOrderType && selectedProducts.length === 0) {
      setProductError(true);
      formElement.querySelector('input[type="checkbox"]')?.focus();
      return;
    }

    setLoading(true);
    setStatus(null);

    try {
      const form = new FormData(formElement);

      form.append("booking_type", bookingType);
      if (bookingType === preOrderType) {
        form.append("selected_products", selectedProducts.join(", "));
        form.append(
          "selected_variant",
          selectedProducts.includes("Mango") ? selectedVariant : "",
        );
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        formElement.reset();
        setSelectedProducts([]);
        setSelectedVariant("");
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

  const [exteriorPreview, bedroomPreview, washroomPreview] = PREVIEW_PHOTOS;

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
          <SectionHeader
            icon={<FaFirstOrder className="text-xl text-primary" />}
            subtitle="Book Now"
            title="Book Your Agro Experience"
            description="Stay at our newly built heritage eco-cottages, visit Pranto Agro, pre-order fresh produce, explore fisheries, or arrange educational and corporate agro tours."
          />
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] items-start">
          <div className="rounded-[30px] bg-gradient-to-br from-[#214f2d] via-primary to-[#728329] p-7 md:p-8 text-white shadow-xl">
            <div className="flex items-center justify-between gap-3">
              <div>
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-Secound_primary">
                  Pranto Resort Preview
                </span>
                <h3 className="mt-2 text-2xl md:text-3xl font-bold">
                  New Heritage Eco-Cottages
                </h3>
              </div>
            </div>

            <div className="mt-5 space-y-3.5">
              <div
                onClick={() => setLightboxIndex(exteriorPreview.slideIndex)}
                className="group relative aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-2xl border border-white/20 bg-black/20 shadow-md"
              >
                <Image
                  src={exteriorPreview.photo.img}
                  alt={exteriorPreview.photo.alt}
                  fill
                  sizes="(max-width: 1023px) 88vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-3 flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">
                    {exteriorPreview.photo.label}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-md bg-white/90 px-2.5 py-1 text-xs font-semibold text-primary">
                    <FiEye />
                    Zoom
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-[1.35fr_0.65fr] gap-3.5">
                <div
                  onClick={() => setLightboxIndex(bedroomPreview.slideIndex)}
                  className="group relative aspect-[16/10] sm:aspect-auto sm:h-48 cursor-pointer overflow-hidden rounded-2xl border border-white/20 bg-black/20 shadow-md"
                >
                  <Image
                    src={bedroomPreview.photo.img}
                    alt={bedroomPreview.photo.alt}
                    fill
                    sizes="(max-width: 639px) 88vw, (max-width: 1023px) 55vw, 26vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute left-3.5 bottom-3 text-xs font-semibold text-white">
                    {bedroomPreview.photo.label}
                  </span>
                </div>

                <div
                  onClick={() => setLightboxIndex(washroomPreview.slideIndex)}
                  className="group relative aspect-[4/5] sm:aspect-auto sm:h-48 cursor-pointer overflow-hidden rounded-2xl border border-white/20 bg-black/20 shadow-md"
                >
                  <Image
                    src={washroomPreview.photo.img}
                    alt={washroomPreview.photo.alt}
                    fill
                    sizes="(max-width: 639px) 88vw, (max-width: 1023px) 32vw, 15vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <span className="absolute left-3 bottom-3 text-xs font-semibold text-white">
                    Ensuite Washroom
                  </span>
                </div>
              </div>
            </div>

            <h4 className="mt-7 text-lg font-bold">Why Book With Us?</h4>
            <div className="mt-3.5 space-y-3 text-sm">
              <div className="rounded-xl bg-white/10 px-4 py-3.5 backdrop-blur-md">
                Heritage Eco-Cottages with Private Veranda &amp; Modern Ensuite
              </div>
              <div className="rounded-xl bg-white/10 px-4 py-3.5 backdrop-blur-md">
                Controlled Environment Agriculture (CEA) &amp; Fresh Farm-to-Table Produce
              </div>
              <div className="rounded-xl bg-white/10 px-4 py-3.5 backdrop-blur-md">
                Fisheries, River Excursions &amp; Educational Agro Tours
              </div>
              <div className="rounded-xl bg-white/10 px-4 py-3.5 backdrop-blur-md">
                Wholesale &amp; Commercial Organic Produce Supply
              </div>
            </div>
          </div>

          <div className="rounded-[30px] bg-white p-8 shadow-2xl shadow-primary/10">
            <form
              id="booking-form"
              onSubmit={handleSubmit}
              className="scroll-mt-40 space-y-6"
            >
              <input
                type="hidden"
                name="access_key"
                value={WEB3FORMS_ACCESS_KEY}
              />

              <input
                type="hidden"
                name="subject"
                value={`New ${bookingType} Booking from Pranto Agro Website`}
              />

              <div>
                <label className="mb-3 block text-sm font-semibold text-gray-700">
                  Select Booking Type
                </label>

                <div className="grid grid-cols-2 gap-3.5">
                  {bookingTypes.map((item) => {
                    const Icon = item.icon;
                    const active = bookingType === item.title;

                    return (
                      <button
                        type="button"
                        key={item.title}
                        onClick={() => setBookingType(item.title)}
                        aria-pressed={active}
                        className={`rounded-2xl border p-4 text-left transition-all ${
                          item.featured ? "col-span-2 flex items-center justify-between" : ""
                        } ${
                          active
                            ? "border-primary bg-primary text-white shadow-md"
                            : "border-gray-200 hover:border-primary/50"
                        }`}
                      >
                        <div className={item.featured ? "flex items-center gap-3" : ""}>
                          <Icon className={item.featured ? "text-2xl shrink-0" : "mb-2 text-xl"} />
                          <div>
                            <span className="block text-sm font-semibold">
                              {item.title}
                            </span>
                            {item.featured && (
                              <span
                                className={`text-xs ${
                                  active ? "text-white/85" : "text-gray-500"
                                }`}
                              >
                                Stay overnight in our newly built twin eco-cottages
                              </span>
                            )}
                          </div>
                        </div>
                        {item.badge && (
                          <span
                            className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                              active
                                ? "bg-white/20 text-white"
                                : "bg-primary/10 text-primary"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  aria-label="Full Name"
                  placeholder="Full Name"
                  className={inputClass}
                  required
                />

                <input
                  type="text"
                  name="phone"
                  aria-label="Phone Number"
                  placeholder="Phone Number"
                  className={inputClass}
                  required
                />
              </div>

              <input
                type="email"
                name="email"
                aria-label="Email Address"
                placeholder="Email Address"
                className={inputClass}
                required
              />

              <input
                type="text"
                name="address"
                aria-label="Address or City"
                placeholder="Address / City"
                className={inputClass}
              />

              {bookingType === cottageStayType && (
                <>
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Check-in Date
                      </label>
                      <input
                        type="date"
                        name="check_in_date"
                        min={today}
                        className={inputClass}
                        required
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                        Check-out Date
                      </label>
                      <input
                        type="date"
                        name="check_out_date"
                        min={today}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <div className="grid gap-5 md:grid-cols-2">
                    <input
                      type="number"
                      name="guests"
                      min={1}
                      aria-label="Number of Guests"
                      placeholder="No. of Guests"
                      className={inputClass}
                      required
                    />
                    <input
                      type="number"
                      name="cottages_requested"
                      min={1}
                      max={10}
                      aria-label="Number of Cottages"
                      placeholder="No. of Cottages (Optional)"
                      className={inputClass}
                    />
                  </div>
                </>
              )}

              {bookingType === preOrderType && (
                <div>
                  <label className="mb-3 block text-sm font-semibold">
                    Select Products
                  </label>

                  <div className="grid grid-cols-1 gap-4 rounded-2xl border p-5 md:grid-cols-2">
                    {productOptions.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-xl border border-gray-200 p-4"
                      >
                        <label className="flex items-center gap-3 text-sm font-medium">
                          <input
                            type="checkbox"
                            checked={selectedProducts.includes(item.name)}
                            onChange={() => toggleProduct(item.name)}
                          />

                          {item.name}
                        </label>

                        {selectedProducts.includes(item.name) &&
                          item.variants && (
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

                                {item.variants.map((variant) => (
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
                  {productError && (
                    <p role="alert" className="mt-2 text-sm text-red-600">
                      Select at least one product.
                    </p>
                  )}
                </div>
              )}

              {bookingType !== preOrderType && bookingType !== cottageStayType && (
                <>
                  <div className="grid gap-5 md:grid-cols-2">
                    <input
                      type="date"
                      name="visit_date"
                      aria-label="Preferred Visit Date"
                      min={today}
                      className={inputClass}
                    />

                    <input
                      type="time"
                      name="visit_time"
                      aria-label="Preferred Visit Time"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <input
                      type="number"
                      name="visitors"
                      min={1}
                      aria-label="Number of Visitors"
                      placeholder="No. of Visitors"
                      className={inputClass}
                    />
                  </div>
                </>
              )}

              {bookingType === preOrderType && (
                <input
                  type="text"
                  name="quantity"
                  aria-label="Quantity"
                  placeholder="Quantity (KG/Ton)"
                  className={inputClass}
                />
              )}

              <textarea
                name="message"
                rows={4}
                aria-label="Additional Message"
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
                  <AiFillCheckCircle className="mt-1 text-2xl shrink-0" />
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
                  <FiXCircle className="mt-1 text-2xl shrink-0" />
                  <div>
                    <h4 className="font-semibold">
                      Oops! Something Went Wrong.
                    </h4>
                    <p className="mt-1 text-sm text-red-600">
                      We couldn&apos;t submit your booking request. Please try
                      again or contact us directly.
                    </p>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>

      {lightboxIndex >= 0 && (
        <LightboxModal
          open={lightboxIndex >= 0}
          close={() => setLightboxIndex(-1)}
          index={lightboxIndex}
          slides={cottagePhotos.map((p) => ({
            src: p.img,
            title: `${p.label} — ${p.date}`,
          }))}
        />
      )}
    </section>
  );
}
