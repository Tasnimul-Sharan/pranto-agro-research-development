"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaChevronDown,
  FaSeedling,
  FaFish,
  FaCampground,
  FaFlask,
  FaHandsHelping,
} from "react-icons/fa";

const navbarData = {
  home: "Home",
  about: "About Us",
  services: "Category",
  products: "Products",
  gallery: "Gallery",
  location: "Location",
  blogs: "Blogs",
  contact: "Contact Us",
  phone: "Phone",
  email: "Email",
  hours: "Mon - Fri: 9:00 - 19:00",
};

const categories = [
  {
    icon: FaSeedling,
    title: "High-Value Agriculture",
    slug: "high-value-agriculture",
  },
  {
    icon: FaFish,
    title: "Fisheries & Aquaculture",
    slug: "fisheries-aquaculture",
  },
  {
    icon: FaCampground,
    title: "Agro-Tourism Experience",
    slug: "agro-tourism-experience",
  },
  {
    icon: FaFlask,
    title: "Research & Development",
    slug: "research-and-development",
  },
  {
    icon: FaHandsHelping,
    title: "Dissemination & Support",
    slug: "dissemination-and-support",
  },
  {
    icon: FaSeedling,
    title: "Agro Museum",
    slug: "agro-museum",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showTopbar, setShowTopbar] = useState(true);
  const [showCategory, setShowCategory] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTopbar(window.scrollY <= 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: navbarData.home, href: "/" },
    { name: navbarData.about, href: "/about" },
    { name: navbarData.services, href: "/category" },
    { name: navbarData.products, href: "/products" },
    { name: navbarData.gallery, href: "/gallery" },
    { name: navbarData.location, href: "/location" },
    { name: navbarData.blogs, href: "/blogs" },
    { name: "Careers", href: "/career-opportunities" },
    { name: navbarData.contact, href: "/contact" },
  ];

  useEffect(() => {
    if (typeof window === "undefined") return;

    window.googleTranslateElementInit = () => {
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: "en,bn",
          autoDisplay: false,
        },
        "google_translate_element",
      );
    };

    const script = document.createElement("script");
    script.src =
      "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className={`hidden md:block bg-primary text-white transition-all duration-500 overflow-hidden ${
          showTopbar ? "max-h-16 py-4" : "max-h-0 py-0"
        }`}
      >
        <div className="custom-container mx-auto flex items-center justify-between text-sm font-medium">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm border border-white/20 transition-all duration-300 hover:scale-110 hover:bg-white/25">
                <FaPhoneAlt className="text-sm" />
              </span>
              <span>+88 01318 252029</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm border border-white/20 transition-all duration-300 hover:scale-110 hover:bg-white/25">
                <FaEnvelope className="text-sm" />
              </span>
              <span>prantoagrobd@gmail.com</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm border border-white/20 transition-all duration-300 hover:scale-110 hover:bg-white/25">
                <FaClock className="text-sm" />
              </span>
              <span>{navbarData.hours}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <select
              className="text-black text-sm px-2 py-1 rounded ml-3 cursor-pointer"
              onChange={(e) => {
                const selectedLang = e.target.value;
                if (!selectedLang) return;

                const combo = document.querySelector(".goog-te-combo");

                if (combo) {
                  combo.value = selectedLang;
                  combo.dispatchEvent(new Event("change"));
                  return;
                }

                const retry = setInterval(() => {
                  const retryCombo = document.querySelector(".goog-te-combo");
                  if (retryCombo) {
                    retryCombo.value = selectedLang;
                    retryCombo.dispatchEvent(new Event("change"));
                    clearInterval(retry);
                  }
                }, 300);
              }}
            >
              <option value="">Language</option>
              <option value="en">English</option>
              <option value="bn">Bangla</option>
            </select>

            <a
              href="https://www.facebook.com/PrantoAgroRDI/"
              className="hover:text-Secound_primary text-base md:text-xl"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com/pranto_ardi/"
              className="hover:text-Secound_primary text-base md:text-xl"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.youtube.com/@PrantoARDI-BD"
              className="hover:text-Secound_primary text-base md:text-xl"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      <nav className="bg-white shadow-sm">
        <div className="custom-container mx-auto flex items-center justify-between">
          <Link href="/" className="w-20 md:w-28">
            <Image
              src="/logo/logo.png"
              alt="Pranto Agro Logo"
              width={1200}
              height={1200}
              className="w-full h-full object-cover"
            />
          </Link>

          <ul className="hidden xl:flex items-center gap-5 text-gray-800 font-medium">
            {links.map((link) => (
              <li key={link.name} className="relative group">
                {link.href === "/category" ? (
                  <>
                    <Link
                      href={link.href}
                      className="flex items-center gap-1 hover:text-primary transition duration-500"
                    >
                      {link.name}
                      <FaChevronDown className="text-xs transition-transform duration-300 group-hover:rotate-180" />
                      <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-500 group-hover:w-full" />
                    </Link>

                    <div className="invisible absolute left-1/2 top-full z-50 w-[540px] -translate-x-1/2 pt-5 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100">
                      <div className="grid grid-cols-2 gap-2 rounded-lg border border-gray-100 bg-white p-3 shadow-2xl">
                        {categories.map((category) => {
                          const Icon = category.icon;

                          return (
                            <Link
                              key={category.slug}
                              href={`/category/${category.slug}`}
                              className="group/item flex items-center gap-3 rounded-md p-3 text-gray-700 transition duration-300 hover:bg-primary/10 hover:text-primary"
                            >
                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary transition duration-300 group-hover/item:bg-primary group-hover/item:text-white">
                                <Icon className="text-lg" />
                              </span>
                              <span className="text-sm font-semibold leading-snug">
                                {category.title}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    href={link.href}
                    className="hover:text-primary transition duration-500"
                  >
                    {link.name}
                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-500 group-hover:w-full" />
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <div className="hidden xl:block">
            <Link
              href="/book-now"
              className="rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-primary/90 hover:shadow-lg"
            >
              Book Now
            </Link>
          </div>

          <button
            onClick={() => setOpen(!open)}
            className="xl:hidden text-2xl text-primary"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* {open && (
          <ul className="md:hidden bg-white border-t px-6 py-4 space-y-3 font-medium">
            {links.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block hover:text-primary"
                >
                  {link.name}
                </Link>

                {link.href === "/category" && (
                  <div className="mt-2 space-y-2 border-l border-primary/20 pl-4">
                    {categories.map((category) => (
                      <Link
                        key={category.slug}
                        href={`/category/${category.slug}`}
                        onClick={() => setOpen(false)}
                        className="block text-sm text-gray-600 hover:text-primary"
                      >
                        {category.title}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
            <li className="pt-3">
              <Link
                href="/book-now"
                onClick={() => setOpen(false)}
                className="block rounded-lg bg-primary px-4 py-3 text-center font-semibold text-white"
              >
                Book Now
              </Link>
            </li>
            <div className="mt-5 border-t pt-5 space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <FaPhoneAlt className="text-primary" />
                <span>+88 01318 252029</span>
              </div>

              <div className="flex items-center gap-2">
                <FaEnvelope className="text-primary" />
                <span>prantoagrobd@gmail.com</span>
              </div>

              <div className="flex items-center gap-2">
                <FaClock className="text-primary" />
                <span>{navbarData.hours}</span>
              </div>

              <select
                className="w-full rounded-md border p-2 text-sm"
                onChange={(e) => {
                  const selectedLang = e.target.value;
                  if (!selectedLang) return;

                  const combo = document.querySelector(".goog-te-combo");

                  if (combo) {
                    combo.value = selectedLang;
                    combo.dispatchEvent(new Event("change"));
                  }
                }}
              >
                <option value="">Language</option>
                <option value="en">English</option>
                <option value="bn">Bangla</option>
              </select>

              <div className="flex items-center justify-center gap-4 pt-2 text-lg">
                <a
                  href="https://www.facebook.com/PrantoAgroRDI/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:scale-110 transition"
                >
                  <FaFacebookF />
                </a>

                <a
                  href="https://www.instagram.com/pranto_ardi/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:scale-110 transition"
                >
                  <FaInstagram />
                </a>

                <a
                  href="https://www.youtube.com/@PrantoARDI-BD"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:scale-110 transition"
                >
                  <FaYoutube />
                </a>
              </div>
            </div>
          </ul>
        )} */}
        <>
          {/* Backdrop */}
          <div
            onClick={() => setOpen(false)}
            className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-all duration-500 ${
              open ? "opacity-100 visible" : "opacity-0 invisible"
            }`}
          />

          {/* Drawer */}
          <div
            className={`fixed top-0 right-0 z-50 h-screen w-[85%] max-w-[380px] bg-white shadow-2xl transition-all duration-500 ease-out ${
              open ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b px-4 py-1">
              <Image src="/logo/logo.png" alt="Logo" width={80} height={80} />

              <button
                onClick={() => setOpen(false)}
                className="rounded-full bg-gray-100 p-2 text-xl text-primary"
              >
                <FaTimes />
              </button>
            </div>

            {/* Menu */}
            <div className="h-[calc(100vh-90px)] overflow-y-auto px-6 py-5">
              <div className="space-y-2">
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 transition hover:bg-primary/10 hover:text-primary"
                >
                  Home
                </Link>

                <Link
                  href="/about"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 transition hover:bg-primary/10 hover:text-primary"
                >
                  About Us
                </Link>

                {/* Category Accordion */}
                <div className="overflow-hidden rounded-xl border">
                  <button
                    onClick={() => setShowCategory(!showCategory)}
                    className="flex w-full items-center justify-between px-4 py-3 font-medium"
                  >
                    Category
                    <FaChevronDown
                      className={`transition duration-300 ${
                        showCategory ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      showCategory ? "max-h-[500px]" : "max-h-0"
                    }`}
                  >
                    <div className="space-y-1 p-3">
                      {categories.map((category) => {
                        const Icon = category.icon;

                        return (
                          <Link
                            key={category.slug}
                            href={`/category/${category.slug}`}
                            onClick={() => setOpen(false)}
                            className="flex items-center gap-3 rounded-lg p-3 text-sm transition hover:bg-primary/10"
                          >
                            <Icon className="text-primary" />
                            {category.title}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <Link
                  href="/products"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 transition hover:bg-primary/10 hover:text-primary"
                >
                  Products
                </Link>

                <Link
                  href="/gallery"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 transition hover:bg-primary/10 hover:text-primary"
                >
                  Gallery
                </Link>

                <Link
                  href="/location"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 transition hover:bg-primary/10 hover:text-primary"
                >
                  Location
                </Link>
                <Link
                  href="/blogs"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 transition hover:bg-primary/10 hover:text-primary"
                >
                  Blogs
                </Link>

                <Link href="/career-opportunities" onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 transition hover:bg-primary/10 hover:text-primary">Careers</Link>
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 transition hover:bg-primary/10 hover:text-primary"
                >
                  Contact Us
                </Link>
              </div>

              {/* CTA */}
              <Link
                href="/book-now"
                onClick={() => setOpen(false)}
                className="mt-6 block rounded-lg bg-primary py-4 text-center font-semibold text-white shadow-xl transition hover:scale-[1.02]"
              >
                Book Now
              </Link>

              {/* Contact Card */}
              <div className="mt-6 rounded-3xl bg-gradient-to-br from-primary to-green-700 p-5 text-white shadow-2xl">
                <h3 className="mb-4 text-lg font-bold">Contact Information</h3>

                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <FaPhoneAlt />
                    <span>+88 01318 252029</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaEnvelope />
                    <span>prantoagrobd@gmail.com</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <FaClock />
                    <span>Mon - Fri: 9:00 - 5:00</span>
                  </div>
                </div>

                <select className="mt-4 w-full rounded-xl border-0 bg-white/20 p-3 text-white outline-none">
                  <option className="text-black">Language</option>
                  <option value="en" className="text-black">
                    English
                  </option>
                  <option value="bn" className="text-black">
                    Bangla
                  </option>
                </select>

                <div className="mt-5 flex justify-center gap-5 text-xl">
                  <a
                    href="https://www.facebook.com/PrantoAgroRDI/"
                    target="_blank"
                    className="transition hover:scale-125"
                  >
                    <FaFacebookF />
                  </a>

                  <a
                    href="https://www.instagram.com/pranto_ardi/"
                    target="_blank"
                    className="transition hover:scale-125"
                  >
                    <FaInstagram />
                  </a>

                  <a
                    href="https://www.youtube.com/@PrantoARDI-BD"
                    target="_blank"
                    className="transition hover:scale-125"
                  >
                    <FaYoutube />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </>
      </nav>

      <div id="google_translate_element" style={{ display: "none" }} />
    </header>
  );
}
