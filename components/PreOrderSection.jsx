"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { FaLeaf } from "react-icons/fa";
import { preOrderLink, preOrderProducts } from "@/data/preOrderProducts.mjs";

export default function PreOrderSection() {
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {preOrderProducts.map((veg, index) => (
            <motion.div
              key={veg.id}
              className="relative h-[420px] rounded-2xl overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <Image
                src={veg.image}
                alt={veg.name}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, (max-width: 1440px) 33vw, 460px"
                className="object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-soft_black via-soft_black/30 to-transparent"></div>

              <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
                <h3 className="text-white text-2xl font-semibold">
                  {veg.name}
                </h3>

                <Link
                  href={preOrderLink(veg)}
                  prefetch={false}
                  aria-label={"Pre Order " + veg.name}
                  className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-Secound_primary hover:text-secondary transition-all duration-500"
                >
                  Pre Order
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
