// "use client";
// import Image from "next/image";
// import { useEffect, useState } from "react";
// import { useTranslation } from "next-i18next";
// import { useRouter } from "next/router";
// import {
//   FaBars,
//   FaTimes,
//   FaPhoneAlt,
//   FaEnvelope,
//   FaClock,
//   FaFacebookF,
//   FaInstagram,
//   FaYoutube,
// } from "react-icons/fa";
// import Link from "next/link";
// import { FaXTwitter } from "react-icons/fa6";

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [showTopbar, setShowTopbar] = useState(true);
//   const { t } = useTranslation("common");
//   const router = useRouter();

//   useEffect(() => {
//     const handleScroll = () => setShowTopbar(window.scrollY <= 20);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const switchLanguage = (lng) => {
//     router.push(router.pathname, router.asPath, { locale: lng });
//   };

//   const links = [
//     { name: t("home"), href: "/" },
//     { name: t("about"), href: "/about" },
//     { name: t("services"), href: "/services" },
//     { name: t("products"), href: "/products/" },
//     { name: t("gallery"), href: "/gallery" },
//     // { name: t("blogs"), href: "blogs" },
//     { name: t("location"), href: "/location" },
//     { name: t("contact"), href: "/contact" },
//   ];

//   return (
//     <header className="sticky top-0 z-50 w-full">
//       {/* ✅ Topbar */}
//       <div
//         className={`bg-primary text-white text-sm transition-all transform duration-500 overflow-hidden ${
//           showTopbar ? "max-h-16 py-4" : "max-h-0 py-0"
//         }`}
//       >
//         <div className="custom-container mx-auto flex items-center justify-between text-base font-medium">
//           <div className="flex items-center gap-6">
//             <div className="flex items-center gap-2">
//               <FaPhoneAlt className="text-white" />
//               <span>+88 01318 252029</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <FaEnvelope className="text-white" />
//               <span>prantoardi@gmail.com</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <FaClock className="text-white" />
//               <span>{t("hours")}</span>
//             </div>
//           </div>

//           <div className="flex items-center gap-6">
//             {/* 🌐 Language Switch Dropdown */}
//             <select
//               value={router.locale}
//               onChange={(e) => switchLanguage(e.target.value)}
//               className="bg-white text-primary font-semibold rounded px-2 py-1 text-sm focus:outline-none cursor-pointer"
//             >
//               <option value="bn">বাংলা</option>
//               <option value="en">English</option>
//             </select>

//             {/* Social icons */}
//             <div className="flex items-center gap-3">
//               <a
//                 href="https://www.facebook.com/PrantoAgroRDI/"
//                 className="hover:text-gray-200"
//               >
//                 <FaFacebookF />
//               </a>
//               <a
//                 href="https://www.instagram.com/pranto_ardi/"
//                 className="hover:text-gray-200"
//               >
//                 <FaInstagram />
//               </a>
//               <a
//                 href="https://www.youtube.com/@PrantoARDI-BD"
//                 className="hover:text-gray-200"
//               >
//                 <FaYoutube />
//               </a>
//             </div>
//           </div>
//         </div>
//       </div>

//       <nav className="bg-white shadow-sm">
//         <div className="custom-container mx-auto flex items-center justify-between">
//           <div className="flex items-center space-x-2">
//             <Link href="/">
//               <Image
//                 src="/logo/logo.png"
//                 alt="Pranto Agro Logo"
//                 width={90}
//                 height={100}
//                 className="cursor-pointer w-full h-full object-cover"
//               />
//             </Link>
//           </div>

//           {/* Desktop Menu */}
//           <ul className="hidden md:flex items-center gap-8 text-gray-800 font-medium relative">
//             {links.map((link) => (
//               <li key={link.name} className="relative group">
//                 <a
//                   href={link.href}
//                   className="relative block hover:text-primary transition duration-500"
//                 >
//                   {link.name}
//                   <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-primary transition-all duration-500 group-hover:w-full"></span>
//                 </a>
//               </li>
//             ))}
//           </ul>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setOpen(!open)}
//             className="md:hidden text-2xl text-primary"
//           >
//             {open ? <FaTimes /> : <FaBars />}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {open && (
//           <ul className="md:hidden bg-white border-t border-gray-200 text-gray-800 flex flex-col px-6 py-4 space-y-3 font-medium">
//             {links.map((link) => (
//               <li key={link.name}>
//                 <a href={link.href} className="block hover:text-primary">
//                   {link.name}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         )}
//       </nav>
//     </header>
//   );
// }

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
  home: "Home",
  about: "About Us",
  services: "Services",
  products: "Products",
  gallery: "Gallery",
  blogs: "Blogs",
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
    { name: navbarData.about, href: "/about" },
    { name: navbarData.services, href: "/services" },
    { name: navbarData.products, href: "/products" },
    { name: navbarData.gallery, href: "/gallery" },
    { name: navbarData.location, href: "/location" },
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
        "google_translate_element"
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
      {/* Topbar */}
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
              className="hover:text-gray-200"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.instagram.com/pranto_ardi/"
              className="hover:text-gray-200"
            >
              <FaInstagram />
            </a>
            <a
              href="https://www.youtube.com/@PrantoARDI-BD"
              className="hover:text-gray-200"
            >
              <FaYoutube />
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="bg-white shadow-sm">
        <div className="custom-container mx-auto flex items-center justify-between">
          <Link href="/">
            <Image
              src="/logo/logo.png"
              alt="Pranto Agro Logo"
              width={90}
              height={100}
            />
          </Link>

          {/* Desktop Menu */}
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

        {/* Mobile Menu */}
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
