"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Our Story", href: "#story" },
    { name: "Why Us", href: "#why-us" },
    { name: "Our Wines", href: "#collection" },
    { name: "Our Process", href: "#process" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <>
      <motion.nav
        className={`fixed left-1/2 z-50 w-full max-w-none rounded-b-[26px] transition-all duration-500 ${
          isScrolled
            ? "top-0 border-b border-brand-gold/20 bg-bg-dark/85 py-3 shadow-lg shadow-black/30 backdrop-blur-[20px]"
            : "top-0 border-b border-brand-cream/10 bg-[#090907]/80 py-4 shadow-lg shadow-black/20 backdrop-blur-[20px]"
        }`}
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="mx-auto flex max-w-[1580px] items-center justify-between px-6 md:px-10 lg:px-14">
          {/* Logo / Brand Name */}
          <a href="#" className="flex items-center space-x-2 group">
            <span className="font-serif text-base md:text-xl font-bold tracking-[0.18em] text-brand-cream group-hover:text-brand-gold transition-colors duration-300 uppercase">
              Homemade Wines
            </span>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden items-center space-x-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[10px] font-bold uppercase tracking-[0.15em] text-brand-cream/85 transition-colors duration-300 hover:text-brand-gold"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#order"
              className="rounded-full border border-brand-gold/70 px-6 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-gold transition-all duration-300 hover:bg-brand-gold hover:text-bg-dark"
            >
              Order Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-brand-cream focus:outline-none p-1"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-bg-dark/95 backdrop-blur-lg z-40 flex flex-col justify-center px-8"
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] as const }}
          >
            <div className="flex flex-col space-y-6 text-center">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-serif text-2xl tracking-[0.1em] text-brand-cream hover:text-brand-gold transition-colors duration-300 font-semibold"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  {link.name}
                </motion.a>
              ))}
              <motion.a
                href="#order"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 px-8 py-3.5 text-xs tracking-[0.2em] uppercase bg-wine-red text-brand-cream border border-brand-gold/20 rounded-full inline-block mx-auto hover:bg-wine-red/80 font-bold"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Order Now
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
