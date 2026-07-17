import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter, Star } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Properties", path: "/properties" },
    { name: "About", path: "/about" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <footer className="w-full bg-black border-t border-white/10 py-12 px-5 sm:px-8 md:px-12 font-sans text-white select-none relative z-30">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-10">
        
        {/* Left Side: Brand Logo, Name, and Small Description */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left max-w-sm">
          <div className="flex items-center gap-3 mb-4">
            <Logo />
            <span className="text-xs font-bold tracking-[0.25em] uppercase text-white">
              FELIPE DIAZ
            </span>
          </div>
          <p className="text-[10px] font-semibold tracking-wider text-white/50 uppercase leading-relaxed mb-4">
            Elevating San Francisco's residential portfolio into timeless personal spaces through deep local insight and refined client support.
          </p>
          <div className="flex items-center gap-2 text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={11} fill="currentColor" />
            ))}
            <span className="text-[9px] font-bold tracking-widest uppercase text-white/80 ml-1">
              5.0 RATED GOOGLE ADVISOR
            </span>
          </div>
        </div>

        {/* Center: Quick Links */}
        <div className="flex flex-col items-center md:items-start">
          <h4 className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#5E0ED7] mb-4">
            Quick Navigation
          </h4>
          <div className="flex flex-wrap md:flex-col items-center md:items-start justify-center gap-x-6 gap-y-2 text-xs font-semibold tracking-widest uppercase text-white/70">
            {quickLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="hover:text-white transition-colors py-1"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        {/* Right Side: Social handles and newsletter call */}
        <div className="flex flex-col items-center md:items-end text-center md:text-right">
          <h4 className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#5E0ED7] mb-4">
            Connect
          </h4>
          <div className="flex gap-4 mb-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center text-white/70 hover:text-[#5E0ED7] hover:border-[#5E0ED7] hover:bg-[#5E0ED7]/5 transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram size={14} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center text-white/70 hover:text-[#5E0ED7] hover:border-[#5E0ED7] hover:bg-[#5E0ED7]/5 transition-all duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={14} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center text-white/70 hover:text-[#5E0ED7] hover:border-[#5E0ED7] hover:bg-[#5E0ED7]/5 transition-all duration-300"
              aria-label="Facebook"
            >
              <Facebook size={14} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-neutral-900 border border-white/5 flex items-center justify-center text-white/70 hover:text-[#5E0ED7] hover:border-[#5E0ED7] hover:bg-[#5E0ED7]/5 transition-all duration-300"
              aria-label="Twitter"
            >
              <Twitter size={14} />
            </a>
          </div>
          <div className="text-[9px] font-bold tracking-widest text-white/30 uppercase">
            ESTATE ADVISORY • BROKER LICENSE #150942
          </div>
        </div>
      </div>

      {/* Under copyright bar */}
      <div className="max-w-7xl mx-auto border-t border-white/5 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[9px] font-bold tracking-widest text-white/40 uppercase">
        <div>
          © 2026 San Francisco Real Estate - Felipe Diaz. All rights reserved.
        </div>
        <div className="flex gap-4">
          <Link to="/contact?subject=other" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <span className="text-white/10 select-none">•</span>
          <Link to="/contact?subject=other" className="hover:text-white transition-colors">
            Terms of Use
          </Link>
        </div>
      </div>
    </footer>
  );
}
