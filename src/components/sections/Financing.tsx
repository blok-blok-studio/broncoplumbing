"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";
import { PHONE_HREF } from "@/config/site";
import { PhoneIcon } from "@/components/icons";

export function Financing() {
  return (
    <section className="relative py-14 sm:py-20 px-4 sm:px-6 bg-[var(--bg-primary)] overflow-hidden">
      <div aria-hidden="true" className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-px bg-gradient-to-r from-transparent via-[color:var(--brand-blue)]/30 to-transparent" />
      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={staggerContainer}
          className="text-center mb-10 sm:mb-14"
        >
          <motion.p variants={fadeUp} className="text-[11px] sm:text-xs font-bold tracking-[0.25em] uppercase text-[color:var(--brand-blue)] mb-3 sm:mb-4 inline-flex items-center gap-2">
            <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
            Financing Available
            <span className="w-8 h-px bg-[color:var(--brand-blue)]" />
          </motion.p>
          <motion.h2 variants={fadeUp} className="font-display text-3xl sm:text-5xl text-[color:var(--text-primary)] mb-4">
            Big jobs don&apos;t have to wait.
          </motion.h2>
          <motion.p variants={fadeUp} className="text-[color:var(--text-secondary)] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            We know big jobs like re-pipes, water heaters, and slab leaks can add up fast. That&apos;s why we work with
            two financing partners so you can get it handled now and pay over time.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl mx-auto"
        >
          <motion.div variants={fadeUp} className="card-service p-7 sm:p-8 flex flex-col items-center gap-4 text-center">
            <div className="flex items-center justify-center h-14">
              <Image src="/logo-sfc-official.png" alt="Service Finance Company" width={220} height={48} className="h-10 w-auto object-contain" />
            </div>
            <p className="text-sm text-[color:var(--text-muted)] leading-relaxed">
              Low fixed rates and flexible terms. A solid option when you need to spread a bigger job out.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="card-service p-7 sm:p-8 flex flex-col items-center gap-4 text-center">
            <div className="flex items-center justify-center h-14">
              <Image src="/logo-hearth.svg" alt="Hearth Financial" width={160} height={52} className="h-10 w-auto object-contain" />
            </div>
            <p className="text-sm text-[color:var(--text-muted)] leading-relaxed">
              See what rate you qualify for in seconds. No hard credit pull, and plenty of lenders to choose from.
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-8 sm:mt-10"
        >
          <a href={PHONE_HREF} className="btn-cta px-7 py-3.5 rounded text-base inline-flex items-center gap-2">
            <PhoneIcon className="w-4 h-4" />
            Ask About Financing
          </a>
        </motion.div>
      </div>
    </section>
  );
}
