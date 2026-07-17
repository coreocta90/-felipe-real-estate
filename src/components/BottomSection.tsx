import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const fadeUpVariants = {
  initial: { opacity: 0, y: 32 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.12,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const headingVariants = {
  initial: { y: "110%" },
  animate: (wordIndex: number) => ({
    y: 0,
    transition: {
      delay: 0.4 + wordIndex * 0.14,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const words = ["Luxury", "Real", "Estate"];

export default function BottomSection() {
  return (
    <div
      id="bottom-section"
      className="w-full flex flex-col gap-8 px-5 sm:px-8 md:px-12 pb-8 md:pb-12 z-10 relative font-sans select-none"
    >
      {/* Row A: Tagline + CTA */}
      <div id="row-a" className="flex flex-row items-center justify-between gap-4">
        {/* Left: Tagline */}
        <motion.p
          variants={fadeUpVariants}
          initial="initial"
          animate="animate"
          custom={5}
          className="text-[10px] sm:text-[11px] md:text-[13px] font-semibold tracking-widest text-white/80 max-w-[140px] sm:max-w-[200px] md:max-w-[280px] uppercase leading-relaxed"
        >
          Turning Real Estate
          <br />
          Dreams Into Reality
          <br />
          For Your Family
        </motion.p>

        {/* Right: CTA Link */}
        <motion.a
          id="valuation-cta"
          href="#valuation"
          variants={fadeUpVariants}
          initial="initial"
          animate="animate"
          custom={6}
          className="flex items-center gap-2 text-base sm:text-xl md:text-[22px] font-semibold tracking-wide text-[#5E0ED7] uppercase whitespace-nowrap hover:opacity-80 transition-opacity focus:outline-none focus:underline"
        >
          <span>Get a Free Valuation</span>
          <ArrowUpRight 
            className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]" 
            strokeWidth={2.5} 
          />
        </motion.a>
      </div>

      {/* Row B: Description + Main Heading */}
      <div id="row-b" className="flex flex-row items-end justify-between gap-3 sm:gap-4">
        {/* Left: Fixed-width description block */}
        <motion.div
          variants={fadeUpVariants}
          initial="initial"
          animate="animate"
          custom={7}
          className="w-[120px] sm:w-[180px] md:w-[280px] shrink-0"
        >
          <p className="text-[9px] sm:text-[10px] md:text-[12px] font-semibold tracking-widest uppercase text-white/80 text-left md:text-right leading-relaxed">
            Premium Real Estate Services Built Around Elevating Your Property Journey Into Striking Reality
          </p>
        </motion.div>

        {/* Right: The main heading */}
        <div id="main-heading" className="flex flex-col items-end text-right">
          {words.map((word, wordIndex) => (
            <div key={wordIndex} className="overflow-hidden">
              <motion.div
                variants={headingVariants}
                initial="initial"
                animate="animate"
                custom={wordIndex}
                style={{
                  fontSize: "clamp(2rem, 9vw, 7.5rem)",
                  lineHeight: 0.88,
                }}
                className="font-semibold uppercase text-white tracking-widest text-right"
              >
                {word}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
