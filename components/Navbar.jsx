"use client";
import Image from "next/image";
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
} from "react-icons/fa";
import Link from "next/link";

const navbarData = {
  preOrder: "Pre-Order",
  home: "Home",
  about: "About Us",
  services: "Category",
  products: "Products",
  gallery: "Gallery",
  // blogs: "Blogs",
  location: "Location",
  contact: "Contact Us",
  phone: "Phone",
  email: "Email",
  hours: "Mon - Fri: 9:00 - 19:00",
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [showTopbar, setShowTopbar] = useState(true);

  useEffect(() => {
    const handleScroll = () => setShowTopbar(window.scrollY <= 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: navbarData.home, href: "/" },
    { name: navbarData.preOrder, href: "/preOrder" },
    { name: navbarData.about, href: "/about" },
    { name: navbarData.services, href: "/category" },
    { name: navbarData.products, href: "/products" },
    { name: navbarData.gallery, href: "/gallery" },
    { name: navbarData.location, href: "/location" },
    // { name: navbarData.blogs, href: "/blogs" },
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
        className={`bg-primary text-white transition-all duration-500 overflow-hidden ${
          showTopbar ? "max-h-16 py-4" : "max-h-0 py-0"
        }`}
      >
        <div className="custom-container mx-auto flex items-center justify-between text-sm font-medium">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <FaPhoneAlt />
              <span>+88 01318 252029</span>
            </div>
            <div className="flex items-center gap-2">
              <FaEnvelope />
              <span>prantoardi@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <FaClock />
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

                // Fallback retry (translator iframe delay safe)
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
          <Link href="/" className="w-20 md:w-24">
            <Image
              src="/logo/logo.png"
              alt="Pranto Agro Logo"
              width={1200}
              height={1200}
              className="w-full h-auto"
            />
          </Link>

          <ul className="hidden md:flex items-center gap-8 text-gray-800 font-medium">
            {links.map((link) => (
              <li key={link.name} className="relative group">
                <Link
                  href={link.href}
                  className="hover:text-primary transition duration-500"
                >
                  {link.name}
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-500 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-2xl text-primary"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {open && (
          <ul className="md:hidden bg-white border-t px-6 py-4 space-y-3 font-medium">
            {links.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="block hover:text-primary">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
      <div id="google_translate_element" style={{ display: "none" }} />
    </header>
  );
}
