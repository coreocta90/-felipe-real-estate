import React, { useState } from "react";
import { motion } from "motion/react";
import { Star, MessageSquareCode, BadgeCheck, ExternalLink, Sparkles } from "lucide-react";
import { testimonialsData } from "../data";

export default function Testimonials() {
  const [filterQuery, setFilterQuery] = useState("");

  const filteredTestimonials = testimonialsData.filter(t => 
    t.clientName.toLowerCase().includes(filterQuery.toLowerCase()) ||
    t.quote.toLowerCase().includes(filterQuery.toLowerCase()) ||
    t.location.toLowerCase().includes(filterQuery.toLowerCase())
  );

  return (
    <div className="w-full min-h-screen bg-neutral-950 py-12 px-5 sm:px-8 md:px-12 font-sans text-white relative">
      {/* Background ambient glows */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#5E0ED7]/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#5E0ED7]/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center md:text-left mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center md:justify-start gap-3 mb-3"
          >
            <span className="w-8 h-[2px] bg-[#5E0ED7]" />
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#5E0ED7]">
              Client Voices
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-semibold tracking-widest uppercase mb-4"
          >
            Client Testimonials
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 uppercase tracking-wider text-xs md:text-sm max-w-2xl leading-relaxed"
          >
            Don't just take our word for it — hear from our distinguished clients about their premium property journeys.
          </motion.p>
        </div>

        {/* Google Reviews Trust Badge and Search Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Trust Badge Left */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-4 bg-gradient-to-br from-neutral-900 to-neutral-900/40 border border-white/10 p-6 sm:p-8 rounded-2xl flex flex-col items-center text-center justify-center select-none"
          >
            <div className="w-12 h-12 rounded-full bg-[#5E0ED7]/15 border border-[#5E0ED7]/30 flex items-center justify-center text-[#5E0ED7] mb-4">
              <Sparkles size={22} />
            </div>
            <div className="text-3xl font-black tracking-wider text-white mb-1">
              5.0 <span className="text-xs text-white/50 font-normal">/ 5.0</span>
            </div>
            
            <div className="flex gap-1.5 text-amber-400 mb-3">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} size={15} fill="currentColor" />
              ))}
            </div>

            <h3 className="text-xs font-bold tracking-widest uppercase mb-1">
              Perfect Google Rating
            </h3>
            <p className="text-[10px] font-semibold text-white/55 uppercase tracking-wider mb-4">
              Based on 50+ Verified Client Reviews
            </p>

            <a
              href="https://google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-widest text-[#5E0ED7] uppercase hover:underline"
            >
              <span>Verify on Google Reviews</span>
              <ExternalLink size={10} />
            </a>
          </motion.div>

          {/* Search Reviews Right */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-8 bg-neutral-900/60 border border-white/10 p-6 sm:p-8 rounded-2xl flex flex-col justify-center"
          >
            <div className="max-w-md">
              <h3 className="text-xs font-bold tracking-widest uppercase text-[#5E0ED7] mb-3">
                Search Reviews
              </h3>
              <p className="text-white/60 uppercase tracking-widest text-[9px] mb-4">
                Filter by neighborhood, property type, or client keyword
              </p>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Filter reviews..."
                  value={filterQuery}
                  onChange={(e) => setFilterQuery(e.target.value)}
                  className="w-full bg-neutral-950/80 border border-white/10 rounded-xl py-3 px-4 text-xs font-semibold uppercase tracking-wider focus:outline-none focus:border-[#5E0ED7] text-white"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Testimonials Cards Grid */}
        {filteredTestimonials.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTestimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                whileHover={{ y: -5 }}
                className="bg-neutral-900 border border-white/10 p-6 sm:p-8 rounded-2xl flex flex-col justify-between shadow-xl transition-all duration-300 relative group text-left h-full"
              >
                {/* Visual quote icon ornament */}
                <div className="absolute top-6 right-6 text-white/5 select-none font-serif text-6xl leading-none transition-colors group-hover:text-[#5E0ED7]/10 duration-300">
                  “
                </div>

                {/* Rating stars */}
                <div className="flex gap-1 text-amber-400 mb-6">
                  {[...Array(testimonial.rating)].map((_, idx) => (
                    <Star key={idx} size={13} fill="currentColor" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-white/95 uppercase tracking-wide text-xs sm:text-[13px] font-semibold leading-relaxed mb-8 flex-1">
                  "{testimonial.quote}"
                </p>

                {/* Client Metadata block */}
                <div className="pt-6 border-t border-white/5 mt-auto flex items-center justify-between">
                  <div>
                    <div className="text-xs font-bold tracking-widest uppercase text-white mb-1 flex items-center gap-1.5">
                      <BadgeCheck size={12} className="text-[#5E0ED7]" />
                      <span>{testimonial.clientName}</span>
                    </div>
                    <div className="text-[9px] font-semibold tracking-wider text-white/50 uppercase">
                      {testimonial.propertyType} • {testimonial.location}
                    </div>
                  </div>
                  <div className="text-[9px] font-semibold text-white/30 tracking-widest uppercase">
                    {testimonial.date}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-neutral-900/40 border border-white/10 rounded-2xl">
            <p className="text-white/50 text-xs font-semibold tracking-widest uppercase">
              No matching reviews found.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
