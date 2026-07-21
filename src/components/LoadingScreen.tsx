"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setLoading(false), 600); // Wait for transition
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 bg-bg-dark z-[99999] flex flex-col items-center justify-center select-none"
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
        >
          {/* Subtle gold glow behind */}
          <div className="absolute w-[400px] h-[400px] bg-wine-red/10 rounded-full blur-[120px] pointer-events-none" />

          <div className="text-center z-10 px-4">
            {/* Elegant Vintage Emblem */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="mb-6 flex justify-center"
            >
              <svg 
                className="w-16 h-16 text-brand-gold" 
                viewBox="0 0 100 100" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1.5"
              >
                {/* Vintage Winery Grape Emblem */}
                <path d="M50 20C40 30 35 45 50 65C65 45 60 30 50 20Z" fill="currentColor" fillOpacity="0.05" />
                <path d="M50 10V20" strokeLinecap="round" />
                <circle cx="50" cy="30" r="4" fill="currentColor" />
                <circle cx="42" cy="38" r="4.5" fill="currentColor" />
                <circle cx="58" cy="38" r="4.5" fill="currentColor" />
                <circle cx="50" cy="46" r="5" fill="currentColor" />
                <circle cx="36" cy="46" r="4" fill="currentColor" />
                <circle cx="64" cy="46" r="4" fill="currentColor" />
                <circle cx="43" cy="54" r="4.5" fill="currentColor" />
                <circle cx="57" cy="54" r="4.5" fill="currentColor" />
                <circle cx="50" cy="62" r="4" fill="currentColor" />
                {/* Tendril */}
                <path d="M50 15C55 12 58 15 56 18C54 21 48 20 48 24" strokeLinecap="round" />
              </svg>
            </motion.div>

            {/* Typography brand names */}
            <motion.h1
              className="font-serif text-3xl md:text-5xl tracking-[0.25em] text-brand-cream uppercase font-light mb-2"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Homemade Wines
            </motion.h1>

            <motion.p
              className="text-brand-gold/60 text-xs md:text-sm tracking-[0.4em] uppercase mb-12 font-light"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Estd. Madikeri, Coorg
            </motion.p>

            {/* Custom Premium Progress Bar */}
            <div className="w-48 h-[1px] bg-brand-cream/10 relative mx-auto overflow-hidden">
              <motion.div
                className="absolute left-0 top-0 h-full bg-brand-gold"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            
            <motion.div 
              className="text-[10px] tracking-[0.2em] uppercase text-brand-cream/30 mt-3"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              Maturing... {Math.min(progress, 100)}%
            </motion.div>
          </div>

          {/* Bottom badge */}
          <motion.div
            className="absolute bottom-10 text-[9px] tracking-[0.3em] uppercase text-brand-cream/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            transition={{ delay: 0.6 }}
          >
            Handcrafted Non-Alcoholic Fermentations
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
