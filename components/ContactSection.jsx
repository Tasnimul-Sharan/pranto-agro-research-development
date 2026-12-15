"use client";
import { FiMail, FiMapPin, FiPhoneCall } from "react-icons/fi";
import { FaRegPaperPlane, FaSeedling } from "react-icons/fa";
import { AiFillCheckCircle } from "react-icons/ai";
import { FiXCircle } from "react-icons/fi";
import { useState } from "react";
import { motion } from "framer-motion";

const contactDetails = [
  {
    icon: FiMapPin,
    label: "Address",
    content: "Haripur Village, Meghna Upazila, Comilla District, Bangladesh",
  },
  {
    icon: FiPhoneCall,
    label: "Phone",
    content: "+88 01324-711849, +88 01324-711846",
    subContent: "+88 01324-412968, +88 01318-202066",
  },
  {
    icon: FiMail,
    label: "Email",
    content: "info@prantoardi.com",
  },
];

const inputClass =
  "w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-800 transition duration-300 placeholder:text-gray-400 focus:border-primary focus:bg-white focus:outline-none focus:ring-4 focus:ring-primary/10";

const WEB3FORMS_ACCESS_KEY = "0bd796bc-7d59-419f-b574-9f6fc5bdf102";

export default function ContactSection() {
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
      const form = new FormData(e.currentTarget);

      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: form,
      });
      const result = await res.json();

      if (res.ok && result.success) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (err) {
      setStatus("error");
    } finally {
      setLoading(false);
      setTimeout(() => setStatus(null), 6000);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-primary/5 to-white py-20">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="custom-container relative mx-auto grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative flex h-full flex-col justify-between overflow-hidden rounded-lg bg-gradient-to-br from-[#234d2e] via-primary to-[#7b842f] p-8 text-white shadow-xl"
        >
          <div className="relative">
            <div className="mb-5 flex items-center gap-3 text-Secound_primary">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 ring-1 ring-white/15">
                <FaSeedling className="text-lg" />
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.22em]">
                How to Visit
              </p>
            </div>

            <h2 className="mb-5 text-3xl font-bold leading-tight text-white md:text-4xl">
              Visit Pranto Agro or contact us anytime
            </h2>

            <p className="mb-10 max-w-md text-sm leading-7 text-white/80">
              We welcome visitors to our agro village in Meghna Upazila, Comilla
              District. You can reach us directly or book a visit online or at
              our Dhaka liaison office.
            </p>
          </div>

          <div className="relative space-y-4">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-start gap-4 border-t border-white/15 pt-4"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white text-lg text-primary">
                    <Icon />
                  </span>

                  <div>
                    <h4 className="text-sm font-semibold text-white">
                      {item.label}
                    </h4>
                    <p className="mt-1 text-sm leading-6 text-white/80">
                      {item.content}
                    </p>
                    {item.subContent && (
                      <p className="text-sm leading-6 text-white/80">
                        {item.subContent}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="flex h-full flex-col justify-between rounded-lg border border-gray-100 bg-white p-6 shadow-xl shadow-primary/10 md:p-8"
        >
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">
              Send a Message
            </p>
            <h3 className="mt-2 text-2xl font-bold text-secondary">
              Tell us about your visit
            </h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500">
              Share your contact details and preferred message. Our team will
              get back to you as soon as possible.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="flex flex-1 flex-col gap-5"
          >
            <input
              type="hidden"
              name="access_key"
              value={WEB3FORMS_ACCESS_KEY}
            />
            <input
              type="hidden"
              name="subject"
              value="New contact message from Pranto Agro website"
            />

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full Name"
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Phone
                </label>
                <input
                  id="phone"
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Phone Number"
                  className={inputClass}
                  required
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Email address
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Email Address"
                className={inputClass}
                required
              />
            </div>
            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-semibold text-gray-700"
              >
                Your message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows={4}
                className={`${inputClass} min-h-[170px] resize-none`}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 font-semibold text-white shadow-lg shadow-primary/20 transition-all duration-500 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <FaRegPaperPlane className="text-lg" />
              {loading ? "Sending..." : "Send Message"}
            </button>

            {status === "success" && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-lg border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-700"
              >
                <AiFillCheckCircle className="h-5 w-5 shrink-0" />
                <span>
                  Thank you. Your message has been received, and our team will
                  contact you shortly.
                </span>
              </motion.div>
            )}

            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
              >
                <FiXCircle className="h-5 w-5 shrink-0" />
                <span>
                  We could not submit your message right now. Please try again
                  or contact us directly.
                </span>
              </motion.div>
            )}
          </form>
        </motion.div>
      </div>
    </section>
  );
}
