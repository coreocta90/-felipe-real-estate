import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import Logo from "./Logo";

interface NavbarProps {
  onOpenMobileMenu: () => void;
}

const fadeDownVariants = {
  initial: { opacity: 0, y: -20 },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.1,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Navbar({ onOpenMobileMenu }: NavbarProps) {
  const location = useLocation();
  const currentPath = location.pathname;

  const links = [
    { name: "Home", path: "/" },
    { name: "Properties", path: "/properties" },
    { name: "About Felipe", path: "/about" },
    { name: "Testimonials", path: "/testimonials" },
    { name: "Contact", path: "/contact" },
  ];

  // Check if current page is Home to use specific styles if necessary, 
  // but a persistent luxury dark nav with backdrop blur ensures perfect readability.
  return (
    <header className="sticky top-0 w-full z-40 bg-black/90 backdrop-blur-md border-b border-white/10 select-none font-sans">
      <nav
        id="main-navbar"
        className="max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 md:px-12 py-4 sm:py-5"
      >
        {/* Left: Logo (custom=0) */}
        <motion.div
          variants={fadeDownVariants}
          initial="initial"
          animate="animate"
          custom={0}
        >
          <Link 
            to="/" 
            className="flex items-center gap-3 focus:outline-none focus:ring-2 focus:ring-[#5E0ED7] rounded-full"
            aria-label="Go to homepage"
          >
            <Logo />
            <span className="hidden sm:inline-block text-[11px] font-bold tracking-[0.25em] uppercase text-white">
              FELIPE DIAZ
            </span>
          </Link>
        </motion.div>

        {/* Center: Nav links (custom=1-5, hidden on mobile, visible md+) */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-[12px] lg:text-[13px] tracking-[0.2em]">
          {links.map((link, index) => {
            const isActive = currentPath === link.path;
            const customIndex = index + 1;
            return (
              <motion.div
                key={link.path}
                variants={fadeDownVariants}
                initial="initial"
                animate="animate"
                custom={customIndex}
                className="relative py-1"
              >
                <Link
                  to={link.path}
                  className={`font-semibold uppercase transition-all duration-300 focus:outline-none focus:underline ${
                    isActive 
                      ? "text-[#5E0ED7]" 
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.name}
                </Link>
                {isActive && (
                  <motion.div 
                    layoutId="activeIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#5E0ED7]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Right: Hamburger + CTA */}
        <div className="flex items-center gap-4">
          <motion.div
            variants={fadeDownVariants}
            initial="initial"
            animate="animate"
            custom={6}
            className="hidden lg:block"
          >
            <Link
              to="/contact?subject=selling"
              className="px-5 py-2 text-xs font-semibold tracking-widest uppercase bg-[#5E0ED7] text-white rounded-full hover:bg-[#5E0ED7]/90 transition-all focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              Get Free Valuation
            </Link>
          </motion.div>

          {/* Hamburger button (custom=7) */}
          <motion.button
            id="hamburger-btn"
            variants={fadeDownVariants}
            initial="initial"
            animate="animate"
            custom={7}
            onClick={onOpenMobileMenu}
            className="w-9 h-9 rounded-full bg-white flex flex-col items-center justify-center gap-[4px] cursor-pointer hover:bg-white/90 transition-colors focus:outline-none focus:ring-2 focus:ring-[#5E0ED7]"
            aria-label="Open menu"
          >
            <span className="w-4 h-0.5 bg-black block" />
            <span className="w-4 h-0.5 bg-black block" />
            <span className="w-4 h-0.5 bg-black block" />
          </motion.button>
        </div>
      </nav>
    </header>
  );
}
