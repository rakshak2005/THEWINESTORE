"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Wine, Sparkles, Heart } from "lucide-react";
import { WineProduct } from "@/types/wine";

interface ProductModalProps {
  product: WineProduct | null;
  onClose: () => void;
  onOrder: (productName: string) => void;
}

export default function ProductModal({ product, onClose, onOrder }: ProductModalProps) {
  if (!product) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal content container */}
        <motion.div
          className="relative w-full max-w-4xl bg-bg-dark border border-brand-gold/20 rounded-sm overflow-hidden z-10 flex flex-col md:flex-row shadow-2xl shadow-brand-gold/5 max-h-[90vh] md:max-h-none"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] as const }}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-brand-cream/60 hover:text-brand-gold z-20 p-2"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          {/* Left Column: Premium Bottle Artwork */}
          <div className="w-full md:w-2/5 p-8 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-brand-cream/5 relative overflow-hidden bg-gradient-to-b from-[#121212] to-bg-dark shrink-0">
            {/* Ambient halo glow */}
            <div 
              className="absolute w-[200px] h-[200px] rounded-full blur-[80px] opacity-15 pointer-events-none"
              style={{ backgroundColor: product.color }}
            />

            {/* Custom SVG Bottle Illustration */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="relative w-48 h-80 z-10 flex items-center justify-center"
            >
              <svg className="w-full h-full" viewBox="0 0 100 250" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Bottle body */}
                <path
                  d="M50 15 C49 15 48 18 48 25 L48 65 C43 72 35 85 35 105 L35 220 C35 228 39 232 47 232 L53 232 C61 232 65 228 65 220 L65 105 C65 85 57 72 52 65 L52 25 C52 18 51 15 50 15 Z"
                  fill={product.color}
                  opacity="0.95"
                  stroke="#C7A54A"
                  strokeWidth="1.5"
                />
                {/* Cork area */}
                <rect x="47" y="10" width="6" height="6" fill="#A1887F" stroke="#C7A54A" strokeWidth="1" />
                {/* Foil wrapper */}
                <path d="M47 15 L53 15 L52 28 L48 28 Z" fill="#C7A54A" />
                
                {/* Custom Label */}
                <rect x="38" y="125" width="24" height="65" fill="#F5F2EB" rx="1" stroke="#6D4C41" strokeWidth="0.5" />
                {/* Label text lines */}
                <text x="50" y="145" fill="#5A0E1B" fontSize="6" fontFamily="Georgia" textAnchor="middle" fontWeight="bold">
                  {product.name.split(" ")[0]}
                </text>
                <text x="50" y="153" fill="#6D4C41" fontSize="4.5" textAnchor="middle" letterSpacing="0.2">
                  COORG
                </text>
                {/* Tiny Gold Emblem in label */}
                <circle cx="50" cy="165" r="3" fill="#C7A54A" />
                <path d="M49 165 L50 163 L51 165 L50 167 Z" fill="#090909" />
                <text x="50" y="180" fill="#090909" fontSize="3" textAnchor="middle" letterSpacing="0.5">
                  0.0% ALC.
                </text>

                {/* Glass shines and reflections */}
                <path d="M41 110 L41 215" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" opacity="0.25" />
                <path d="M60 110 L60 215" stroke="#FFFFFF" strokeWidth="0.5" strokeLinecap="round" opacity="0.1" />
              </svg>
            </motion.div>

            {/* Vintage Emblem Overlay */}
            <div className="mt-4 text-center z-10">
              <span className="font-serif text-sm tracking-[0.2em] text-brand-gold uppercase">{product.name}</span>
              <p className="text-[10px] text-brand-cream/50 tracking-[0.1em] uppercase mt-1">Estd. Madikeri</p>
            </div>
          </div>

          {/* Right Column: Detailed Product Story & Badges */}
          <div className="w-full md:w-3/5 p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-[85vh]">
            <div>
              {/* Product title */}
              <div className="mb-6">
                <span className="text-xs tracking-[0.2em] uppercase text-brand-gold font-medium mb-1 inline-block">
                  {product.tagline}
                </span>
                <h3 className="font-serif text-3xl md:text-4xl text-brand-cream uppercase tracking-wide">
                  {product.name}
                </h3>
              </div>

              {/* Story */}
              <div className="mb-6">
                <h4 className="font-serif text-xs text-brand-gold tracking-[0.15em] uppercase mb-2">The Story</h4>
                <p className="text-brand-cream/70 text-xs md:text-sm font-light leading-relaxed">
                  {product.story}
                </p>
              </div>

              {/* Key badges grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center space-x-3 p-3 bg-brand-cream/5 border border-brand-cream/5 rounded-sm">
                  <Wine className="w-4 h-4 text-brand-gold shrink-0" />
                  <div>
                    <h5 className="text-[10px] text-brand-gold uppercase tracking-[0.1em]">Taste Profile</h5>
                    <p className="text-brand-cream/80 text-[11px] font-light leading-tight">{product.tasteNotes.join(", ")}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-brand-cream/5 border border-brand-cream/5 rounded-sm">
                  <Heart className="w-4 h-4 text-brand-gold shrink-0" />
                  <div>
                    <h5 className="text-[10px] text-brand-gold uppercase tracking-[0.1em]">Serving Occasion</h5>
                    <p className="text-brand-cream/80 text-[11px] font-light leading-tight">{product.occasions[0]}</p>
                  </div>
                </div>
              </div>

              {/* Ingredients Badges */}
              <div className="mb-6">
                <h4 className="font-serif text-xs text-brand-gold tracking-[0.15em] uppercase mb-3">Ingredients</h4>
                <div className="flex flex-wrap gap-2">
                  {product.ingredients.map((ing) => (
                    <span
                      key={ing}
                      className="px-2.5 py-1 text-[10px] tracking-[0.05em] text-brand-cream/80 bg-brand-gold/5 border border-brand-gold/20 rounded-sm"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              {/* Serving Recommendations */}
              <div className="mb-8 p-4 border border-brand-gold/10 bg-brand-gold/5 rounded-sm flex items-start space-x-3">
                <Sparkles className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-serif text-xs text-brand-gold tracking-[0.15em] uppercase mb-1">Serving Guide</h4>
                  <p className="text-brand-cream/70 text-[11px] md:text-xs font-light leading-relaxed">
                    {product.servingRecs}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Order CTA */}
            <div className="border-t border-brand-cream/5 pt-6 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onOrder(product.name)}
                className="flex-grow py-3 bg-brand-gold text-bg-dark hover:bg-wine-red hover:text-brand-cream hover:border-wine-red text-xs tracking-[0.2em] uppercase font-bold text-center rounded-sm transition-all duration-300 border border-brand-gold hover:border-brand-cream"
              >
                Quick Order on WhatsApp
              </button>
              <button
                onClick={onClose}
                className="py-3 px-6 border border-brand-cream/20 hover:border-brand-gold hover:text-brand-gold text-xs tracking-[0.2em] uppercase text-brand-cream rounded-sm transition-all duration-300 font-semibold"
              >
                Close Details
              </button>
            </div>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
