"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const reviews = [
    {
      text: "An absolute masterpiece. We served the Classic Grape at our family anniversary and everyone, from grandparents to teenagers, was delighted. The cardamoms and honey notes are rich and incredibly complex.",
      author: "Rajesh & Kavitha Gowda",
      role: "Family Gathering Hosts",
      location: "Bangalore",
    },
    {
      text: "Finding a mature, sophisticated non-alcoholic drink with body and depth was impossible until I discovered these. The tangy Nellikai wine with black pepper is now my daily evening wellness digestif.",
      author: "Dr. Aditya Sen",
      role: "Ayurveda Wellness Specialist",
      location: "Mumbai",
    },
    {
      text: "The Pineapple Wine is bright, refreshing, and incredibly aromatic. We ordered 10 bottles as corporate gifts for our clients, and the response was stellar. The wood-straw box adds a gorgeous premium finish.",
      author: "Sarah D'Souza",
      role: "Event Curator & Stylist",
      location: "Goa",
    },
  ];

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  // Cinematic cozy wine pouring backdrop
  const bgImage = "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1920&q=80";

  return (
    <section 
      className="relative py-24 md:py-32 bg-cover bg-center border-b border-brand-cream/5 overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark overlay mask */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#090909]/95 via-black/85 to-[#090909]/95" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-20 text-center">
        <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-gold mb-6 inline-block font-semibold">
          Customer Notes
        </span>
        
        {/* Quote insignia icon */}
        <div className="flex justify-center mb-8">
          <div className="w-12 h-12 rounded-full border border-brand-gold/20 flex items-center justify-center bg-brand-gold/5 text-brand-gold/50">
            <Quote size={20} />
          </div>
        </div>

        {/* Slidable Review Area */}
        <div className="min-h-[220px] md:min-h-[180px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="px-2"
            >
              <p className="font-serif text-lg md:text-2xl tracking-wide text-brand-cream/90 leading-relaxed italic mb-8">
                "{reviews[current].text}"
              </p>
              
              <h3 className="font-serif text-base md:text-lg tracking-wider text-brand-gold uppercase font-semibold">
                {reviews[current].author}
              </h3>
              <p className="text-[10px] md:text-xs text-brand-cream/60 tracking-[0.2em] uppercase font-medium mt-1">
                {reviews[current].role} • {reviews[current].location}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Slide Nav Controls */}
        <div className="flex justify-center items-center space-x-6 mt-12">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-brand-cream/10 hover:border-brand-gold hover:text-brand-gold flex items-center justify-center transition-colors duration-300 text-brand-cream"
            aria-label="Previous review"
            data-hover="true"
          >
            <ChevronLeft size={16} />
          </button>
          
          <div className="flex space-x-2">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  current === idx ? "w-4 bg-brand-gold" : "bg-brand-cream/20"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-brand-cream/10 hover:border-brand-gold hover:text-brand-gold flex items-center justify-center transition-colors duration-300 text-brand-cream"
            aria-label="Next review"
            data-hover="true"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
