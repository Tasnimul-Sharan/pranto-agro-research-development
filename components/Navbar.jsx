// "use client";
// import Image from "next/image";
// import { useEffect, useState } from "react";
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

// const navbarData = {
//   preOrder: "Pre-Order",
//   home: "Home",
//   about: "About Us",
//   services: "Category",
//   products: "Products",
//   gallery: "Gallery",
//   // blogs: "Blogs",
//   location: "Location",
//   contact: "Contact Us",
//   phone: "Phone",
//   email: "Email",
//   hours: "Mon - Fri: 9:00 - 19:00",
// };

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const [showTopbar, setShowTopbar] = useState(true);

//   useEffect(() => {
//     const handleScroll = () => setShowTopbar(window.scrollY <= 20);
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   const links = [
//     { name: navbarData.home, href: "/" },
//     { name: navbarData.preOrder, href: "/preOrder" },
//     { name: navbarData.about, href: "/about" },
//     { name: navbarData.services, href: "/category" },
//     { name: navbarData.products, href: "/products" },
//     { name: navbarData.gallery, href: "/gallery" },
//     { name: navbarData.location, href: "/location" },
//     // { name: navbarData.blogs, href: "/blogs" },
//     { name: navbarData.contact, href: "/contact" },
//   ];

//   useEffect(() => {
//     if (typeof window === "undefined") return;

//     window.googleTranslateElementInit = () => {
//       new window.google.translate.TranslateElement(
//         {
//           pageLanguage: "en",
//           includedLanguages: "en,bn",
//           autoDisplay: false,
//         },
//         "google_translate_element",
//       );
//     };

//     const script = document.createElement("script");
//     script.src =
//       "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
//     script.async = true;
//     document.body.appendChild(script);

//     return () => {
//       document.body.removeChild(script);
//     };
//   }, []);

//   return (
//     <header className="sticky top-0 z-50 w-full">
//       <div
//         className={`bg-primary text-white transition-all duration-500 overflow-hidden ${
//           showTopbar ? "max-h-16 py-4" : "max-h-0 py-0"
//         }`}
//       >
//         <div className="custom-container mx-auto flex items-center justify-between text-sm font-medium">
//           <div className="flex items-center gap-6">
//             <div className="flex items-center gap-2">
//               <FaPhoneAlt />
//               <span>+88 01318 252029</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <FaEnvelope />
//               <span>prantoardi@gmail.com</span>
//             </div>
//             <div className="flex items-center gap-2">
//               <FaClock />
//               <span>{navbarData.hours}</span>
//             </div>
//           </div>

//           <div className="flex items-center gap-4">
//             <select
//               className="text-black text-sm px-2 py-1 rounded ml-3 cursor-pointer"
//               onChange={(e) => {
//                 const selectedLang = e.target.value;
//                 if (!selectedLang) return;

//                 const combo = document.querySelector(".goog-te-combo");

//                 if (combo) {
//                   combo.value = selectedLang;
//                   combo.dispatchEvent(new Event("change"));
//                   return;
//                 }

//                 // Fallback retry (translator iframe delay safe)
//                 const retry = setInterval(() => {
//                   const retryCombo = document.querySelector(".goog-te-combo");
//                   if (retryCombo) {
//                     retryCombo.value = selectedLang;
//                     retryCombo.dispatchEvent(new Event("change"));
//                     clearInterval(retry);
//                   }
//                 }, 300);
//               }}
//             >
//               <option value="">Language</option>
//               <option value="en">English</option>
//               <option value="bn">Bangla</option>
//             </select>

//             <a
//               href="https://www.facebook.com/PrantoAgroRDI/"
//               className="hover:text-Secound_primary text-base md:text-xl"
//             >
//               <FaFacebookF />
//             </a>
//             <a
//               href="https://www.instagram.com/pranto_ardi/"
//               className="hover:text-Secound_primary text-base md:text-xl"
//             >
//               <FaInstagram />
//             </a>
//             <a
//               href="https://www.youtube.com/@PrantoARDI-BD"
//               className="hover:text-Secound_primary text-base md:text-xl"
//             >
//               <FaYoutube />
//             </a>
//           </div>
//         </div>
//       </div>

//       <nav className="bg-white shadow-sm">
//         <div className="custom-container mx-auto flex items-center justify-between">
//           <Link href="/" className="w-20 md:w-24">
//             <Image
//               src="/logo/logo.png"
//               alt="Pranto Agro Logo"
//               width={1200}
//               height={1200}
//               className="w-full h-auto"
//             />
//           </Link>

//           <ul className="hidden md:flex items-center gap-8 text-gray-800 font-medium">
//             {links.map((link) => (
//               <li key={link.name} className="relative group">
//                 <Link
//                   href={link.href}
//                   className="hover:text-primary transition duration-500"
//                 >
//                   {link.name}
//                   <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-primary transition-all duration-500 group-hover:w-full" />
//                 </Link>
//               </li>
//             ))}
//           </ul>

//           {/* Mobile Toggle */}
//           <button
//             onClick={() => setOpen(!open)}
//             className="md:hidden text-2xl text-primary"
//           >
//             {open ? <FaTimes /> : <FaBars />}
//           </button>
//         </div>

//         {open && (
//           <ul className="md:hidden bg-white border-t px-6 py-4 space-y-3 font-medium">
//             {links.map((link) => (
//               <li key={link.name}>
//                 <Link href={link.href} className="block hover:text-primary">
//                   {link.name}
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         )}
//       </nav>
//       <div id="google_translate_element" style={{ display: "none" }} />
//     </header>
//   );
// }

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

          <ul className="hidden md:flex items-center gap-8 text-gray-800 font-medium">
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

                    <div className="invisible absolute left-1/2 top-full z-50 w-[540px] -translate-x-1/2 pt-5 opacity-0 transition-all duration-300 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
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
          </ul>
        )}
      </nav>

      <div id="google_translate_element" style={{ display: "none" }} />
    </header>
  );
}
