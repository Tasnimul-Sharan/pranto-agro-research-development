"use client";

import Image from "next/image";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPhoneAlt,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoMail } from "react-icons/io5";

export default function Footer() {
  return (
    <footer className="w-full font-sans">
      {/* 🔶 Top Yellow Bar */}
      <div className="bg-[#eddd5e]">
        <div className="custom-container mx-auto flex flex-col md:flex-row justify-between items-center px-6 py-8 text-gray-800 text-sm font-medium">
          {/* Left Bengali Text */}
          <div className="flex gap-2 md:gap-4 items-center text-lg">
            <span>Farmers</span>
            <span>•</span>
            <span>Agribusiness</span>
            <span>•</span>
            <span>Production</span>
            <span>•</span>
            <span>Products</span>
          </div>

          {/* <div className="flex flex-wrap items-center gap-4 mt-2 md:mt-0 text-lg">
            <div className="flex items-center gap-2">
              <div className="bg-white p-3 rounded-full">
                <FaPhoneAlt className="text-primary text-xl" />
              </div>
              <span>+88 01318 252029</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-white p-3 rounded-full">
                <IoMail className="text-primary text-xl" />
              </div>
              <span>prantoardi@gmail.com</span>
            </div>
          </div> */}
          <div className="flex flex-wrap items-center gap-4 mt-2 md:mt-0 text-lg">
            {/* 📞 Phone Numbers */}
            <div className="flex items-center gap-2">
              <div className="bg-white p-3 rounded-full">
                <FaPhoneAlt className="text-primary text-xl" />
              </div>
              <div className="flex flex-col leading-snug">
                <span>+88 01324 711849, +88 01324 711846</span>
                <span>+88 01324 412968, +88 01318 202066</span>
              </div>
            </div>

            {/* 📧 Email */}
            <div className="flex items-center gap-2">
              <div className="bg-white p-3 rounded-full">
                <IoMail className="text-primary text-xl" />
              </div>
              <span>prantoardi@gmail.com</span>
            </div>
          </div>
        </div>
      </div>

      {/* 🩶 Main Footer Area */}
      <div className="bg-[#FEFDF5] py-16 relative overflow-hidden">
        <div className="custom-container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 px-6">
          {/* 1️⃣ Logo + Description */}
          <div>
            <div className="w-full mb-4 relative">
              <Image
                src="/logo/logo.png"
                alt="Pranto Logo"
                width={150}
                height={150}
                className="object-cover"
                priority
              />
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 leading-snug mb-3">
              Pranto Agro Research & Development Initiatives
            </h2>
            <p className="text-gray-700 text-base leading-relaxed">
              A pioneering agro-fisheries project in Horipur, Meghna, Comilla,
              blending sustainable farming, research, and hands-on agro-tourism.
            </p>

            <div className="flex gap-4 mt-5 text-primary">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <FaFacebookF className="hover:scale-110 text-xl transition cursor-pointer" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <FaInstagram className="hover:scale-110 text-xl transition cursor-pointer" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer">
                <FaXTwitter className="hover:scale-110 text-xl transition cursor-pointer" />
              </a>
            </div>
          </div>

          {/* 2️⃣ Useful Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Useful Link
            </h3>
            <ul className="space-y-2 text-base text-gray-700">
              <li className="hover:text-primary cursor-pointer">Home</li>
              <li className="hover:text-primary cursor-pointer">Services</li>
              <li className="hover:text-primary cursor-pointer">About Us</li>
              <li className="hover:text-primary cursor-pointer">Gallery</li>
              <li className="hover:text-primary cursor-pointer">Blogs</li>
              <li className="hover:text-primary cursor-pointer">Contact Us</li>
            </ul>
          </div>

          {/* 3️⃣ Our Address */}
          {/* <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Our Address
            </h3>
            <ul className="text-base text-gray-700 space-y-1">
              <li>Pranto ARDI</li>
              <li>Haripur, Meghna</li>
              <li>Comilla, Bangladesh</li>
            </ul>
          </div> */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Our Address
            </h3>
            <ul className="text-base text-gray-700 space-y-1 mb-4">
              <li>Pranto ARDI</li>
              <li>Haripur, Meghna</li>
              <li>Comilla, Bangladesh</li>
            </ul>

            <h4 className="text-lg font-semibold text-gray-800 mb-2">
              Corporate Office
            </h4>
            <ul className="text-base text-gray-700 space-y-1">
              <li>Printers Building</li>
              <li>12–14th Floor, 5 Rajuk Avenue</li>
              <li>Motijheel, Dhaka</li>
            </ul>
          </div>

          {/* 4️⃣ Working Time */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Working Time
            </h3>
            <ul className="text-base text-gray-700 space-y-1">
              <li>Mon - Fri: 9.00am – 5.00pm</li>
              <li>Saturday: 10.00am – 6.00pm</li>
              <li>Sunday Closed</li>
            </ul>
          </div>
        </div>

        {/* ⚪ Bottom Border & Copyright */}
        <div className="flex justify-center mt-10 pt-6 text-center text-sm text-gray-600">
          <div className="w-[90%] md:w-[70%] border-t border-gray-200 pt-6">
            <div className="flex flex-col md:flex-row justify-center items-center gap-4">
              {/* <p>Terms & Conditions | Privacy Policy</p> */}
              <p>Copyright © 2025 Pranto. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
