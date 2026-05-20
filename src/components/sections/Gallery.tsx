"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { GALLERY } from "@/lib/data";

export function Gallery() {
  return (
    <section className="relative py-14 sm:py-20 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden">
      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="mb-8 sm:mb-12"
        >
          <motion.p
            variants={fadeUp}
            className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue-deep)] mb-3 sm:mb-4 inline-flex items-center gap-2"
          >
            <span className="w-8 h-px bg-[color:var(--brand-blue-deep)]" />
            Real Jobs. Real Work.
          </motion.p>
          <motion.h2
            variants={fadeUp}
            className="font-display text-3xl sm:text-5xl lg:text-6xl text-[color:var(--text-primary)]"
          >
            Seen it all.
            <br />
            <span className="bg-gradient-to-r from-[color:var(--brand-blue-deep)] to-[color:var(--brand-blue-bright)] bg-clip-text text-transparent">
              Fixed it all.
            </span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={staggerContainer}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4"
        >
          {GALLERY.map((item) => (
            <motion.div
              key={item.src}
              variants={fadeUp}
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="relative overflow-hidden rounded-sm group aspect-[3/4]"
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) calc(50vw - 20px), (max-width: 768px) calc(50vw - 24px), calc(25vw - 20px)"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 translate-y-0 opacity-100 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 transition-all duration-300">
                <p className="text-white font-display text-sm sm:text-base uppercase tracking-wide">{item.label}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
