import React from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { Award, Compass, ShieldCheck, HeartHandshake, ArrowRight, Quote, Star } from "lucide-react";

const stats = [
  { value: "50+", label: "PROPERTIES SOLD" },
  { value: "15+", label: "YEARS EXP." },
  { value: "5.0", label: "GOOGLE RATING" },
  { value: "$150M+", label: "SALES VOLUME" }
];

const highlights = [
  {
    icon: Compass,
    title: "Local Market Expert",
    desc: "Deep knowledge of San Francisco's complex micro-neighborhoods, building-by-building dynamics, and historical valuation trends."
  },
  {
    icon: Award,
    title: "Negotiation Excellence",
    desc: "A proven record of securing the best deals for buyers and maximizing final sales prices for luxury listings."
  },
  {
    icon: HeartHandshake,
    title: "Personalized Service",
    desc: "A client-first, highly responsive approach that turns stressful real estate transactions into rewarding visual journeys."
  },
  {
    icon: ShieldCheck,
    title: "Full-Service Support",
    desc: "Complete concierge support from pre-sale renovation guidance to professional staging, private showings, and seamless escrows."
  }
];

const smallTestimonials = [
  {
    quote: "Felipe made our home buying process completely seamless. He understands the SF luxury market like no other.",
    client: "The Henderson Family",
    location: "Pacific Heights"
  },
  {
    quote: "Sold our house in Russian Hill within 5 days. Felipe's marketing strategy and presentation were world-class.",
    client: "Marcus & Elissa K.",
    location: "Russian Hill"
  }
];

export default function About() {
  return (
    <div className="w-full min-h-screen bg-neutral-950 py-12 px-5 sm:px-8 md:px-12 font-sans text-white relative">
      {/* Background radial glows */}
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-[#5E0ED7]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-[#5E0ED7]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Top Header */}
        <div className="text-center md:text-left mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center md:justify-start gap-3 mb-3"
          >
            <span className="w-8 h-[2px] bg-[#5E0ED7]" />
            <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#5E0ED7]">
              The Advisor
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl font-semibold tracking-widest uppercase"
          >
            About Felipe Diaz
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/60 uppercase tracking-widest text-xs mt-2"
          >
            Your Premier San Francisco Real Estate Specialist
          </motion.p>
        </div>

        {/* Bio & Photo Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          {/* Left Column: Premium Photo Wrapper */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative group select-none"
          >
            <div className="absolute -inset-2 bg-gradient-to-r from-[#5E0ED7] to-purple-600 rounded-3xl blur-md opacity-20 group-hover:opacity-35 transition duration-1000" />
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600"
                alt="Felipe Diaz"
                className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              
              {/* Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-black/60 backdrop-blur-md border border-white/10 p-4 rounded-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#5E0ED7] flex items-center justify-center font-bold text-white tracking-normal text-xs">
                  ★
                </div>
                <div>
                  <div className="text-[11px] font-bold tracking-widest text-white uppercase">Felipe Diaz</div>
                  <div className="text-[9px] font-semibold text-white/50 tracking-wider uppercase">Top-Tier Elite Specialist</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Bio Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col justify-center text-left"
          >
            <p className="text-[#5E0ED7] text-xs font-bold tracking-[0.3em] uppercase mb-4">
              A Passion For Perfection
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold uppercase tracking-widest mb-6 leading-snug">
              Elevating San Francisco's Fine Properties
            </h2>
            <div className="space-y-6 text-white/80 uppercase tracking-wide text-xs sm:text-sm font-semibold leading-relaxed">
              <p>
                With over 15 years of focused experience in the highly competitive San Francisco real estate market, Felipe Diaz has established an unshakeable reputation as one of the premier luxury property advisors in the Bay Area.
              </p>
              <p>
                His deep-rooted understanding of San Francisco’s unique architectural heritage, complex micro-neighborhoods, and exclusive development blocks provides a unique competitive edge for his discerning clientele.
              </p>
              <p>
                By blending personalized customer concierge care with robust technical negotiation techniques, Felipe continues to break sale benchmarks, earning a flawless 5.0 rating across his 50+ successful property transactions.
              </p>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-white/10">
              {stats.map((stat, i) => (
                <div key={i} className="text-center sm:text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-white mb-1">
                    {stat.value.includes("+") ? (
                      <>
                        <span className="text-[#5E0ED7]">{stat.value.slice(-1)}</span>
                        <span>{stat.value.slice(0, -1)}</span>
                      </>
                    ) : stat.value.includes("$") ? (
                      <>
                        <span className="text-[#5E0ED7]">$</span>
                        <span>{stat.value.slice(1)}</span>
                      </>
                    ) : (
                      stat.value
                    )}
                  </div>
                  <div className="text-[9px] font-bold tracking-widest text-white/50 uppercase">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Why Choose Felipe (Highlights Grid) */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-semibold uppercase tracking-widest mb-3">
              Why Discerning Clients Choose Felipe
            </h2>
            <p className="text-white/50 uppercase tracking-widest text-[10px] sm:text-xs">
              Built on elite standards, data precision, and structural support
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => {
              const IconComp = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-neutral-900/60 border border-white/10 p-6 sm:p-8 rounded-2xl flex flex-col text-left"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#5E0ED7]/15 border border-[#5E0ED7]/35 flex items-center justify-center text-[#5E0ED7] mb-6">
                    <IconComp size={22} />
                  </div>
                  <h3 className="text-lg font-bold uppercase tracking-widest mb-3 text-white">
                    {item.title}
                  </h3>
                  <p className="text-white/60 uppercase tracking-wider text-[10px] sm:text-xs leading-relaxed font-semibold mt-auto">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Small Testimonials Grid */}
        <div className="mb-24 bg-neutral-900/40 border border-white/10 p-8 sm:p-12 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 text-white/5 select-none font-serif text-9xl leading-none">
            “
          </div>
          <div className="relative z-10">
            <h3 className="text-lg font-bold tracking-widest uppercase mb-8 text-[#5E0ED7] text-center sm:text-left">
              Client Accolades
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {smallTestimonials.map((t, index) => (
                <div key={index} className="flex flex-col gap-4 text-left border-l border-[#5E0ED7] pl-6 py-2">
                  <div className="flex gap-1 text-amber-400">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} size={11} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-white/80 uppercase tracking-wide text-xs sm:text-sm font-semibold italic leading-relaxed">
                    "{t.quote}"
                  </p>
                  <div className="mt-2">
                    <div className="text-[11px] font-bold tracking-widest uppercase text-white">{t.client}</div>
                    <div className="text-[9px] font-semibold tracking-wider uppercase text-white/55">{t.location}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link
                to="/testimonials"
                className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#5E0ED7] hover:underline"
              >
                <span>Read All Client Reviews</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom CTA Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto border-t border-white/10 pt-12"
        >
          <h2 className="text-xl sm:text-2xl font-bold uppercase tracking-widest mb-4">
            Partner With Felipe Diaz
          </h2>
          <p className="text-white/60 uppercase tracking-widest text-[10px] sm:text-xs mb-8 leading-relaxed max-w-md mx-auto">
            Take the first step toward realizing your real estate vision in San Francisco.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-[#5E0ED7] hover:bg-[#5E0ED7]/90 text-white font-bold text-xs tracking-[0.25em] uppercase py-4 px-8 rounded-full transition-all duration-300 focus:outline-none"
          >
            <span>Request Free Consultation</span>
            <ArrowRight size={14} />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
