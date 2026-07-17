import React from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const links = [
    { name: "Home", path: "/" },
    { name: "Properties", path: "/properties" },
    { name: "About Felipe", path: "/about" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mobile-menu-overlay"
          initial={{ opacity: 0, y: "-100%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100%" }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col px-6 sm:px-10 py-6 font-sans text-white"
        >
          {/* Top Row */}
          <div className="flex items-center justify-between w-full">
            <Logo />
            <button
              id="mobile-menu-close-btn"
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-black cursor-pointer hover:bg-white/90 transition-colors focus:outline-none"
              aria-label="Close menu"
            >
              <X size={18} strokeWidth={2.5} />
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-8 mt-16 text-left">
            {links.map((link, index) => (
              <motion.div
                key={link.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + index * 0.08, duration: 0.4 }}
              >
                <Link
                  to={link.path}
                  onClick={onClose}
                  className="text-3xl font-semibold tracking-widest uppercase text-white hover:text-[#5E0ED7] transition-colors"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div 
            id="mobile-menu-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-auto pb-10"
          >
            <Link
              to="/contact?subject=selling"
              onClick={onClose}
              className="flex items-center gap-1.5 text-xl font-semibold tracking-widest uppercase text-[#5E0ED7] hover:text-[#5E0ED7]/80 transition-colors"
            >
              Get a Free Valuation
              <ArrowUpRight size={22} strokeWidth={2.5} />
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
