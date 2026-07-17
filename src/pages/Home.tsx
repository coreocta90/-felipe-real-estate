import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { 
  ArrowUpRight, 
  MapPin, 
  Building, 
  BedDouble, 
  Bath, 
  Maximize2, 
  ArrowRight, 
  Compass, 
  Award, 
  HeartHandshake, 
  ShieldCheck, 
  Star, 
  TrendingUp, 
  Calendar, 
  DollarSign, 
  CheckCircle, 
  Sparkles,
  ArrowRightLeft,
  Clock
} from "lucide-react";

// Section wrapper for automatic on-scroll fade up animations
const SectionWrapper = ({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

// Custom interactive Counter component for count-up stats animations
interface CounterProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

function Counter({ end, duration = 2000, prefix = "", suffix = "", decimals = 0 }: CounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(progress * end);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [hasStarted, end, duration]);

  return (
    <span ref={elementRef}>
      {prefix}
      {count.toFixed(decimals)}
      {suffix}
    </span>
  );
}

// Reusable star rating component
const StarRating = ({ count }: { count: number }) => {
  return (
    <div className="flex gap-1 text-amber-400">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < count ? "currentColor" : "none"}
          className={i < count ? "text-amber-400" : "text-neutral-200"}
        />
      ))}
    </div>
  );
};

const heroStatItems = [
  {
    id: "sold",
    hasPlus: true,
    number: 50,
    label: "PROPERTIES\nSOLD",
    customIndex: 2,
  },
  {
    id: "experience",
    hasPlus: true,
    number: 15,
    label: "YEARS\nEXPERIENCE",
    customIndex: 3,
  },
  {
    id: "rating",
    hasPlus: false,
    number: 5.0,
    decimals: 1,
    label: "GOOGLE\nRATING",
    customIndex: 4,
  },
];

const words = ["Luxury", "Real", "Estate"];

export default function Home() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="w-full bg-black overflow-x-hidden relative font-sans text-white">
      
      {/* ==================== SECTION 1: HERO (Keep existing & Enhance) ==================== */}
      <div 
        id="home-hero-container" 
        className="relative w-full min-h-[calc(100vh-80px)] flex flex-col justify-between overflow-hidden"
      >
        {/* Background Real Estate Video / Image Fallback */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920")',
          }}
        >
          <video
            id="bg-video-element"
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920"
          >
            <source src="https://cdn.pixabay.com/vimeo/539543868/HD_1920_1080_25fps.mp4" type="video/mp4" />
            <source src="https://videos.pexels.com/video-files/856764/856764-hd_1920_1080_25fps.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/50" />
        </div>

        {/* Middle Stats Section (Vertically centered, right-aligned) */}
        <div className="relative z-10 flex-1 flex items-center justify-end px-5 sm:px-8 md:px-12 py-12 md:py-0 select-none">
          <div className="flex flex-row gap-6 sm:gap-10 md:gap-12">
            {heroStatItems.map((stat) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: stat.customIndex * 0.12,
                  duration: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col items-end text-right"
              >
                {/* Number */}
                <div
                  style={{ fontSize: "clamp(2rem, 5.5vw, 3.5rem)" }}
                  className="font-semibold text-white leading-none mb-1 flex items-center justify-end"
                >
                  <Counter 
                    end={stat.number} 
                    prefix={stat.hasPlus ? "+" : ""} 
                    decimals={stat.decimals || 0}
                  />
                </div>
                {/* Label */}
                <div className="text-[11px] sm:text-[12px] font-bold tracking-widest uppercase text-white/90 whitespace-pre-line leading-tight">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Title & Tagline Section */}
        <div className="relative z-10 w-full flex flex-col gap-8 px-5 sm:px-8 md:px-12 pb-8 md:pb-12 select-none">
          {/* Row A: Tagline + CTA */}
          <div className="flex flex-row items-center justify-between gap-4">
            <motion.p
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-[10px] sm:text-[11px] md:text-[13px] font-semibold tracking-widest text-white/80 max-w-[140px] sm:max-w-[200px] md:max-w-[280px] uppercase leading-relaxed"
            >
              Turning Real Estate
              <br />
              Dreams Into Reality
              <br />
              For Your Family
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.72, duration: 0.6 }}
            >
              <Link
                to="/contact?subject=selling"
                className="flex items-center gap-2 text-base sm:text-xl md:text-[22px] font-semibold tracking-wide text-[#5E0ED7] uppercase whitespace-nowrap hover:text-[#7A2BFF] transition-colors focus:outline-none focus:underline"
              >
                <span>Get a Free Valuation</span>
                <ArrowUpRight className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]" strokeWidth={2.5} />
              </Link>
            </motion.div>
          </div>

          {/* Row B: Description + Main Heading */}
          <div className="flex flex-row items-end justify-between gap-3 sm:gap-4">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.84, duration: 0.6 }}
              className="w-[120px] sm:w-[180px] md:w-[280px] shrink-0"
            >
              <p className="text-[9px] sm:text-[10px] md:text-[12px] font-semibold tracking-widest uppercase text-white/80 text-left md:text-right leading-relaxed">
                Premium Real Estate Services Built Around Elevating Your Property Journey Into Striking Reality
              </p>
            </motion.div>

            <div className="flex flex-col items-end text-right">
              {words.map((word, wordIndex) => (
                <div key={wordIndex} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      delay: 0.4 + wordIndex * 0.14,
                      duration: 0.7,
                      ease: [0.22, 1, 0.36, 1],
                    }}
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
      </div>

      {/* ==================== SECTION 2: FEATURED PROPERTIES PREVIEW ==================== */}
      <SectionWrapper className="bg-neutral-950 text-white py-24 px-5 sm:px-8 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#5E0ED7]" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#5E0ED7]">
                Curated Selection
              </span>
              <span className="w-8 h-[2px] bg-[#5E0ED7]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-widest mb-4">
              Featured Properties
            </h2>
            <p className="text-white/60 uppercase tracking-wider text-xs max-w-xl mx-auto leading-relaxed">
              Handpicked luxury properties in San Francisco's most sought-after neighborhoods
            </p>
          </div>

          {/* Grid Layout (3 cards in a row) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            
            {/* Card 1: Pacific Heights Estate */}
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden select-none">
                <img
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800"
                  alt="Pacific Heights Estate"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-[#5E0ED7] text-white font-bold text-xs tracking-widest uppercase px-4 py-2 rounded-full">
                  $4,200,000
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white/90 text-[10px] font-bold tracking-widest bg-black/60 backdrop-blur-md py-1.5 px-3 rounded-full">
                  <MapPin size={10} className="text-[#5E0ED7]" />
                  <span>PACIFIC HEIGHTS</span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow text-left">
                <div className="mb-2 text-[#5E0ED7] text-[10px] font-bold tracking-widest uppercase">
                  ESTATE
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-2 text-white">
                  Pacific Heights Estate
                </h3>
                <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-6 flex items-start gap-1">
                  <span>2940 Broadway, San Francisco, CA 94115</span>
                </p>

                {/* Specs Section */}
                <div className="grid grid-cols-3 border-t border-b border-white/10 py-4 mb-6 text-center text-xs">
                  <div className="flex flex-col items-center">
                    <BedDouble size={14} className="text-[#5E0ED7] mb-1.5" />
                    <span className="font-bold text-white">5 BEDS</span>
                  </div>
                  <div className="flex flex-col items-center border-l border-r border-white/10">
                    <Bath size={14} className="text-[#5E0ED7] mb-1.5" />
                    <span className="font-bold text-white">4.5 BATHS</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Maximize2 size={14} className="text-[#5E0ED7] mb-1.5" />
                    <span className="font-bold text-white">4,200 SQFT</span>
                  </div>
                </div>

                <Link
                  to="/properties"
                  className="w-full mt-auto bg-transparent hover:bg-[#5E0ED7] text-white hover:text-white border border-[#5E0ED7] py-3 text-center text-xs font-bold tracking-[0.2em] uppercase rounded-xl transition-all duration-300"
                >
                  View Details
                </Link>
              </div>
            </motion.div>

            {/* Card 2: Marina District Condo */}
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden select-none">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
                  alt="Marina District Condo"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-[#5E0ED7] text-white font-bold text-xs tracking-widest uppercase px-4 py-2 rounded-full">
                  $1,850,000
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white/90 text-[10px] font-bold tracking-widest bg-black/60 backdrop-blur-md py-1.5 px-3 rounded-full">
                  <MapPin size={10} className="text-[#5E0ED7]" />
                  <span>MARINA DISTRICT</span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow text-left">
                <div className="mb-2 text-[#5E0ED7] text-[10px] font-bold tracking-widest uppercase">
                  CONDO
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-2 text-white">
                  Marina District Condo
                </h3>
                <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-6 flex items-start gap-1">
                  <span>1550 Marina Blvd, San Francisco, CA 94123</span>
                </p>

                {/* Specs Section */}
                <div className="grid grid-cols-3 border-t border-b border-white/10 py-4 mb-6 text-center text-xs">
                  <div className="flex flex-col items-center">
                    <BedDouble size={14} className="text-[#5E0ED7] mb-1.5" />
                    <span className="font-bold text-white">3 BEDS</span>
                  </div>
                  <div className="flex flex-col items-center border-l border-r border-white/10">
                    <Bath size={14} className="text-[#5E0ED7] mb-1.5" />
                    <span className="font-bold text-white">2 BATHS</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Maximize2 size={14} className="text-[#5E0ED7] mb-1.5" />
                    <span className="font-bold text-white">1,900 SQFT</span>
                  </div>
                </div>

                <Link
                  to="/properties"
                  className="w-full mt-auto bg-transparent hover:bg-[#5E0ED7] text-white hover:text-white border border-[#5E0ED7] py-3 text-center text-xs font-bold tracking-[0.2em] uppercase rounded-xl transition-all duration-300"
                >
                  View Details
                </Link>
              </div>
            </motion.div>

            {/* Card 3: Noe Valley Family Home */}
            <motion.div
              whileHover={{ y: -6, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl flex flex-col h-full"
            >
              <div className="relative h-64 overflow-hidden select-none">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
                  alt="Noe Valley Family Home"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-[#5E0ED7] text-white font-bold text-xs tracking-widest uppercase px-4 py-2 rounded-full">
                  $3,100,000
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 text-white/90 text-[10px] font-bold tracking-widest bg-black/60 backdrop-blur-md py-1.5 px-3 rounded-full">
                  <MapPin size={10} className="text-[#5E0ED7]" />
                  <span>NOE VALLEY</span>
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow text-left">
                <div className="mb-2 text-[#5E0ED7] text-[10px] font-bold tracking-widest uppercase">
                  HOUSE
                </div>
                <h3 className="text-xl font-bold uppercase tracking-widest mb-2 text-white">
                  Noe Valley Family Home
                </h3>
                <p className="text-xs font-semibold text-white/60 uppercase tracking-wider mb-6 flex items-start gap-1">
                  <span>4122 24th St, San Francisco, CA 94114</span>
                </p>

                {/* Specs Section */}
                <div className="grid grid-cols-3 border-t border-b border-white/10 py-4 mb-6 text-center text-xs">
                  <div className="flex flex-col items-center">
                    <BedDouble size={14} className="text-[#5E0ED7] mb-1.5" />
                    <span className="font-bold text-white">4 BEDS</span>
                  </div>
                  <div className="flex flex-col items-center border-l border-r border-white/10">
                    <Bath size={14} className="text-[#5E0ED7] mb-1.5" />
                    <span className="font-bold text-white">3.5 BATHS</span>
                  </div>
                  <div className="flex flex-col items-center">
                    <Maximize2 size={14} className="text-[#5E0ED7] mb-1.5" />
                    <span className="font-bold text-white">3,400 SQFT</span>
                  </div>
                </div>

                <Link
                  to="/properties"
                  className="w-full mt-auto bg-transparent hover:bg-[#5E0ED7] text-white hover:text-white border border-[#5E0ED7] py-3 text-center text-xs font-bold tracking-[0.2em] uppercase rounded-xl transition-all duration-300"
                >
                  View Details
                </Link>
              </div>
            </motion.div>

          </div>

          {/* Bottom Call to Action */}
          <div className="text-center">
            <Link
              to="/properties"
              className="inline-flex items-center gap-3 bg-[#5E0ED7] hover:bg-[#5D0CD3] text-white font-bold text-xs tracking-[0.25em] uppercase py-4 px-10 rounded-xl transition-all duration-300 shadow-md w-full sm:w-auto"
            >
              <span>View All Properties</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* ==================== SECTION 3: WHY CHOOSE FELIPE ==================== */}
      <SectionWrapper className="bg-neutral-950 text-white py-24 px-5 sm:px-8 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#5E0ED7]" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#5E0ED7]">
                Elite Standards
              </span>
              <span className="w-8 h-[2px] bg-[#5E0ED7]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-widest mb-4">
              Why Choose Felipe Diaz
            </h2>
            <p className="text-white/60 uppercase tracking-wider text-xs max-w-xl mx-auto leading-relaxed">
              Experience the difference of working with a top-tier real estate professional
            </p>
          </div>

          {/* Features 2x2 Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            
            {/* Feature 1 */}
            <div className="bg-neutral-900 border border-white/10 p-8 rounded-2xl shadow-sm hover:shadow-md hover:bg-neutral-800/60 transition-all flex gap-6 items-start text-left">
              <div className="w-14 h-14 rounded-xl bg-[#5E0ED7]/10 border border-[#5E0ED7]/20 flex items-center justify-center text-[#5E0ED7] shrink-0">
                <Compass size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold uppercase tracking-wider mb-2 text-white">
                  Local Market Expert
                </h3>
                <p className="text-white/70 uppercase tracking-wider text-xs leading-relaxed font-semibold">
                  15+ years of deep San Francisco market knowledge, architectural nuances, and pricing strategies.
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-neutral-900 border border-white/10 p-8 rounded-2xl shadow-sm hover:shadow-md hover:bg-neutral-800/60 transition-all flex gap-6 items-start text-left">
              <div className="w-14 h-14 rounded-xl bg-[#5E0ED7]/10 border border-[#5E0ED7]/20 flex items-center justify-center text-[#5E0ED7] shrink-0">
                <Award size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold uppercase tracking-wider mb-2 text-white">
                  Negotiation Excellence
                </h3>
                <p className="text-white/70 uppercase tracking-wider text-xs leading-relaxed font-semibold">
                  Average 98% of asking price achieved, representing buyers and sellers with persistent advocacy.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-neutral-900 border border-white/10 p-8 rounded-2xl shadow-sm hover:shadow-md hover:bg-neutral-800/60 transition-all flex gap-6 items-start text-left">
              <div className="w-14 h-14 rounded-xl bg-[#5E0ED7]/10 border border-[#5E0ED7]/20 flex items-center justify-center text-[#5E0ED7] shrink-0">
                <HeartHandshake size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold uppercase tracking-wider mb-2 text-white">
                  Personalized Service
                </h3>
                <p className="text-white/70 uppercase tracking-wider text-xs leading-relaxed font-semibold">
                  Tailored strategy for every client, guaranteeing high-speed response, complete discretion, and care.
                </p>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-neutral-900 border border-white/10 p-8 rounded-2xl shadow-sm hover:shadow-md hover:bg-neutral-800/60 transition-all flex gap-6 items-start text-left">
              <div className="w-14 h-14 rounded-xl bg-[#5E0ED7]/10 border border-[#5E0ED7]/20 flex items-center justify-center text-[#5E0ED7] shrink-0">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h3 className="text-lg font-bold uppercase tracking-wider mb-2 text-white">
                  Full-Service Support
                </h3>
                <p className="text-white/70 uppercase tracking-wider text-xs leading-relaxed font-semibold">
                  From listing design and private tours to professional marketing, mortgage guidance, and beyond.
                </p>
              </div>
            </div>

          </div>

          {/* Custom Horizontal Stats Bar */}
          <div className="bg-neutral-900 text-white rounded-2xl p-8 sm:p-10 border border-white/10 shadow-lg text-center">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              <div className="flex flex-col items-center justify-center">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#5E0ED7] mb-2 flex items-center">
                  <Counter end={50} prefix="+" />
                </span>
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-white/75 uppercase">
                  Properties Sold
                </span>
              </div>
              <div className="flex flex-col items-center justify-center pt-6 sm:pt-0">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#5E0ED7] mb-2 flex items-center">
                  <Counter end={150} prefix="$" suffix="M+" />
                </span>
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-white/75 uppercase">
                  Sales Volume
                </span>
              </div>
              <div className="flex flex-col items-center justify-center pt-6 sm:pt-0">
                <span className="text-3xl sm:text-4xl font-extrabold text-[#5E0ED7] mb-2 flex items-center justify-center">
                  <Counter end={5.0} decimals={1} />
                </span>
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-white/75 uppercase">
                  Google Rating
                </span>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ==================== SECTION 4: TESTIMONIALS PREVIEW ==================== */}
      <SectionWrapper className="bg-neutral-950 text-white py-24 px-5 sm:px-8 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#5E0ED7]" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#5E0ED7]">
                Distinguished Feedback
              </span>
              <span className="w-8 h-[2px] bg-[#5E0ED7]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-widest mb-4">
              Client Success Stories
            </h2>
            <p className="text-white/60 uppercase tracking-wider text-xs max-w-xl mx-auto leading-relaxed">
              Don't just take our word for it — hear from our verified home buyers and sellers
            </p>
          </div>

          {/* Testimonial Cards (3 Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            
            {/* Review 1 */}
            <div className="bg-neutral-900 border border-white/10 p-8 rounded-2xl flex flex-col justify-between shadow-sm relative text-left h-full group hover:shadow-md transition-shadow">
              <div className="absolute top-6 right-6 text-[#5E0ED7]/10 select-none font-serif text-6xl leading-none">
                “
              </div>
              <div>
                <div className="mb-4">
                  <StarRating count={5} />
                </div>
                <p className="text-neutral-200 uppercase tracking-wide text-xs sm:text-[13px] font-semibold leading-relaxed mb-8">
                  "Felipe helped us find our dream home in Pacific Heights. His knowledge saved us $200k!"
                </p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <div className="text-xs font-bold tracking-widest uppercase text-white mb-0.5">
                  Sarah & John M.
                </div>
                <div className="text-[10px] font-bold text-white/50 uppercase tracking-wider">
                  PACIFIC HEIGHTS BUYERS
                </div>
              </div>
            </div>

            {/* Review 2 */}
            <div className="bg-neutral-900 border border-white/10 p-8 rounded-2xl flex flex-col justify-between shadow-sm relative text-left h-full group hover:shadow-md transition-shadow">
              <div className="absolute top-6 right-6 text-[#5E0ED7]/10 select-none font-serif text-6xl leading-none">
                “
              </div>
              <div>
                <div className="mb-4">
                  <StarRating count={4} />
                </div>
                <p className="text-neutral-200 uppercase tracking-wide text-xs sm:text-[13px] font-semibold leading-relaxed mb-8">
                  "Professional, responsive, and truly cares. Sold our home in 5 days above asking!"
                </p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <div className="text-xs font-bold tracking-widest uppercase text-white mb-0.5">
                  Michael Chen
                </div>
                <div className="text-[10px] font-bold text-white/50 uppercase tracking-wider">
                  MARINA DISTRICT SELLER
                </div>
              </div>
            </div>

            {/* Review 3 */}
            <div className="bg-neutral-900 border border-white/10 p-8 rounded-2xl flex flex-col justify-between shadow-sm relative text-left h-full group hover:shadow-md transition-shadow">
              <div className="absolute top-6 right-6 text-[#5E0ED7]/10 select-none font-serif text-6xl leading-none">
                “
              </div>
              <div>
                <div className="mb-4">
                  <StarRating count={5} />
                </div>
                <p className="text-neutral-200 uppercase tracking-wide text-xs sm:text-[13px] font-semibold leading-relaxed mb-8">
                  "Best realtor in SF! Felipe's expertise in luxury properties is unmatched."
                </p>
              </div>
              <div className="pt-4 border-t border-white/10">
                <div className="text-xs font-bold tracking-widest uppercase text-white mb-0.5">
                  David Thompson
                </div>
                <div className="text-[10px] font-bold text-white/50 uppercase tracking-wider">
                  RUSSIAN HILL SELLER
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Link */}
          <div className="text-center">
            <Link
              to="/testimonials"
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-[#5E0ED7] hover:underline"
            >
              <span>Read All Reviews</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* ==================== SECTION 5: SERVICE AREAS ==================== */}
      <SectionWrapper className="bg-[#5E0ED7] text-white py-24 px-5 sm:px-8 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-[1px] bg-white/40" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-white/90">
                Location Coverage
              </span>
              <span className="w-8 h-[1px] bg-white/40" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-widest mb-4">
              Servicing All San Francisco Neighborhoods
            </h2>
            <p className="text-white/70 uppercase tracking-wider text-xs max-w-xl mx-auto leading-relaxed">
              Deep transaction expertise across the unique micro-neighborhoods of the peninsula
            </p>
          </div>

          {/* Neighborhood Badges Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {[
              "Pacific Heights",
              "Marina District",
              "Noe Valley",
              "Russian Hill",
              "Mission District",
              "Sunset District",
              "Richmond District",
              "SOMA"
            ].map((area) => (
              <motion.div
                key={area}
                whileHover={{ scale: 1.05 }}
                className="border border-white/30 text-white hover:bg-white hover:text-[#5E0ED7] py-3.5 px-4 rounded-full text-center text-[10px] sm:text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-sm cursor-pointer select-none"
              >
                {area}
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* ==================== SECTION 6: RECENT SALES ==================== */}
      <SectionWrapper className="bg-neutral-950 text-white py-24 px-5 sm:px-8 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#5E0ED7]" />
              <span className="text-xs font-bold tracking-[0.3em] uppercase text-[#5E0ED7]">
                Proven Excellence
              </span>
              <span className="w-8 h-[2px] bg-[#5E0ED7]" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold uppercase tracking-widest mb-4">
              Recent Success Stories
            </h2>
            <p className="text-white/60 uppercase tracking-wider text-xs max-w-xl mx-auto leading-relaxed">
              Recent transactions that speak for themselves
            </p>
          </div>

          {/* 3 cards with list price vs sale price */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1 */}
            <div className="bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col text-left">
              <div className="relative h-48 select-none">
                <img
                  src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800"
                  alt="Pacific Heights Victorian"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute top-4 left-4 bg-[#5E0ED7] text-white font-bold text-[10px] tracking-widest uppercase px-3 py-1 rounded-full">
                  SOLD
                </div>
              </div>
              <div className="p-6">
                <div className="text-[10px] font-bold tracking-widest uppercase text-[#5E0ED7] mb-1">
                  PACIFIC HEIGHTS
                </div>
                <h3 className="text-lg font-bold uppercase tracking-widest text-white mb-4">
                  Pacific Heights Victorian
                </h3>
                
                {/* Sale metrics */}
                <div className="space-y-3.5 text-xs border-t border-white/10 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white/50 font-bold tracking-widest uppercase text-[10px]">Sold Price</span>
                    <span className="font-extrabold text-[#5E0ED7] text-base">$4.5M</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/50 font-bold tracking-widest uppercase text-[10px]">Listed Price</span>
                    <span className="font-bold text-neutral-300">$4.2M</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-dashed border-white/10 pt-3">
                    <span className="text-white/50 font-bold tracking-widest uppercase text-[10px]">Over Asking</span>
                    <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded text-[11px]">+$300k (+7%)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/50 font-bold tracking-widest uppercase text-[10px]">Days On Market</span>
                    <span className="font-semibold text-neutral-200 flex items-center gap-1">
                      <Clock size={11} className="text-[#5E0ED7]" /> 12 Days
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col text-left">
              <div className="relative h-48 select-none">
                <img
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800"
                  alt="Marina Condo"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute top-4 left-4 bg-[#5E0ED7] text-white font-bold text-[10px] tracking-widest uppercase px-3 py-1 rounded-full">
                  SOLD
                </div>
              </div>
              <div className="p-6">
                <div className="text-[10px] font-bold tracking-widest uppercase text-[#5E0ED7] mb-1">
                  MARINA DISTRICT
                </div>
                <h3 className="text-lg font-bold uppercase tracking-widest text-white mb-4">
                  Marina Condo
                </h3>
                
                {/* Sale metrics */}
                <div className="space-y-3.5 text-xs border-t border-white/10 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white/50 font-bold tracking-widest uppercase text-[10px]">Sold Price</span>
                    <span className="font-extrabold text-[#5E0ED7] text-base">$2.1M</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/50 font-bold tracking-widest uppercase text-[10px]">Listed Price</span>
                    <span className="font-bold text-neutral-300">$1.95M</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-dashed border-white/10 pt-3">
                    <span className="text-white/50 font-bold tracking-widest uppercase text-[10px]">Over Asking</span>
                    <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded text-[11px]">+$150k (+7.7%)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/50 font-bold tracking-widest uppercase text-[10px]">Days On Market</span>
                    <span className="font-semibold text-neutral-200 flex items-center gap-1">
                      <Clock size={11} className="text-[#5E0ED7]" /> 8 Days
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-neutral-900 border border-white/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col text-left">
              <div className="relative h-48 select-none">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
                  alt="Noe Valley Home"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute top-4 left-4 bg-[#5E0ED7] text-white font-bold text-[10px] tracking-widest uppercase px-3 py-1 rounded-full">
                  SOLD
                </div>
              </div>
              <div className="p-6">
                <div className="text-[10px] font-bold tracking-widest uppercase text-[#5E0ED7] mb-1">
                  NOE VALLEY
                </div>
                <h3 className="text-lg font-bold uppercase tracking-widest text-white mb-4">
                  Noe Valley Home
                </h3>
                
                {/* Sale metrics */}
                <div className="space-y-3.5 text-xs border-t border-white/10 pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-white/50 font-bold tracking-widest uppercase text-[10px]">Sold Price</span>
                    <span className="font-extrabold text-[#5E0ED7] text-base">$3.3M</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/50 font-bold tracking-widest uppercase text-[10px]">Listed Price</span>
                    <span className="font-bold text-neutral-300">$3.1M</span>
                  </div>
                  <div className="flex justify-between items-center border-t border-dashed border-white/10 pt-3">
                    <span className="text-white/50 font-bold tracking-widest uppercase text-[10px]">Over Asking</span>
                    <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded text-[11px]">+$200k (+6.5%)</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-white/50 font-bold tracking-widest uppercase text-[10px]">Days On Market</span>
                    <span className="font-semibold text-neutral-200 flex items-center gap-1">
                      <Clock size={11} className="text-[#5E0ED7]" /> 15 Days
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </SectionWrapper>

      {/* ==================== SECTION 7: CTA SECTION ==================== */}
      <SectionWrapper className="relative py-32 px-5 sm:px-8 md:px-12 text-center overflow-hidden">
        {/* Background photo with overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none select-none">
          <img
            src="https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=1600"
            alt="Luxury interior"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>

        <div className="max-w-3xl mx-auto relative z-10 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-[#5E0ED7]/25 border border-[#5E0ED7]/45 flex items-center justify-center text-[#5E0ED7] mb-6">
            <Sparkles size={20} className="animate-pulse" />
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-[0.15em] mb-4 text-white leading-tight">
            Ready To Find Your Dream Home?
          </h2>
          <p className="text-white/70 uppercase tracking-widest text-[10px] sm:text-xs md:text-sm max-w-xl leading-relaxed mb-10 font-semibold">
            Let Felipe guide you through San Francisco's competitive real estate market with ease
          </p>

          {/* Responsive side by side buttons */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link
              to="/contact?subject=selling"
              className="bg-[#5E0ED7] hover:bg-[#5D0CD3] text-white font-bold text-xs tracking-[0.25em] uppercase py-4 px-8 rounded-xl transition-all duration-300 shadow-lg text-center w-full sm:w-60"
            >
              Get Free Valuation
            </Link>
            <Link
              to="/properties"
              className="border border-white hover:bg-white hover:text-black text-white font-bold text-xs tracking-[0.25em] uppercase py-4 px-8 rounded-xl transition-all duration-300 text-center w-full sm:w-60"
            >
              Browse Properties
            </Link>
          </div>
        </div>
      </SectionWrapper>

      {/* ==================== SECTION 8: FINAL STATS BAR ==================== */}
      <section className="bg-black text-white py-12 px-5 sm:px-8 md:px-12 border-t border-white/5 relative z-10 select-none">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 text-center">
            
            {/* Stat 1 */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-[#5E0ED7]/10 flex items-center justify-center text-[#5E0ED7] mb-3">
                <TrendingUp size={16} />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                <Counter end={50} prefix="+" />
              </div>
              <div className="text-[10px] font-bold tracking-widest text-white/50 uppercase">
                Properties Sold
              </div>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-[#5E0ED7]/10 flex items-center justify-center text-[#5E0ED7] mb-3">
                <Clock size={16} />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                <Counter end={15} prefix="+" />
              </div>
              <div className="text-[10px] font-bold tracking-widest text-white/50 uppercase">
                Years Experience
              </div>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-[#5E0ED7]/10 flex items-center justify-center text-[#5E0ED7] mb-3">
                <DollarSign size={16} />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                <Counter end={150} prefix="$" suffix="M+" />
              </div>
              <div className="text-[10px] font-bold tracking-widest text-white/50 uppercase">
                Sales Volume
              </div>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-[#5E0ED7]/10 flex items-center justify-center text-[#5E0ED7] mb-3">
                <Star size={16} fill="currentColor" />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
                <Counter end={5.0} decimals={1} />
              </div>
              <div className="text-[10px] font-bold tracking-widest text-white/50 uppercase">
                Google Rating
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
