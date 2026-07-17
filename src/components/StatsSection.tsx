import React from "react";
import { motion } from "motion/react";

interface StatItem {
  id: string;
  hasPlus: boolean;
  number: string;
  label: string;
  customIndex: number;
}

const stats: StatItem[] = [
  {
    id: "sold",
    hasPlus: true,
    number: "50",
    label: "PROPERTIES\nSOLD",
    customIndex: 2,
  },
  {
    id: "experience",
    hasPlus: true,
    number: "15",
    label: "YEARS\nEXPERIENCE",
    customIndex: 3,
  },
  {
    id: "rating",
    hasPlus: false,
    number: "5.0",
    label: "GOOGLE\nRATING",
    customIndex: 4,
  },
];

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

export default function StatsSection() {
  return (
    <div
      id="stats-section"
      className="flex-1 flex items-center justify-end px-5 sm:px-8 md:px-12 py-8 md:py-0 select-none z-10 relative font-sans"
    >
      <div className="flex flex-row gap-6 sm:gap-10 md:gap-12">
        {stats.map((stat) => (
          <motion.div
            key={stat.id}
            variants={fadeUpVariants}
            initial="initial"
            animate="animate"
            custom={stat.customIndex}
            className="flex flex-col items-end text-right"
          >
            {/* Number wrapper */}
            <div
              style={{ fontSize: "clamp(2rem, 5.5vw, 3.5rem)" }}
              className="font-semibold text-white leading-none mb-1 flex items-center justify-end"
            >
              {stat.hasPlus && (
                <span className="text-[#5E0ED7] text-[0.6em] mr-1 select-none font-semibold">
                  +
                </span>
              )}
              <span>{stat.number}</span>
            </div>

            {/* Label wrapper */}
            <div className="text-[11px] sm:text-[12px] font-semibold tracking-widest uppercase text-white/90 whitespace-pre-line leading-tight">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
