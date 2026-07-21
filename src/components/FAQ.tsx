"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: "Is this wine completely non-alcoholic?",
      a: "Yes, our fruit wines contain 0.0% alcohol by volume. We utilize specialized traditional recipes that allow fermentation to yield deep, complex flavor characters and healthy fruit enzymes, but deactivate yeast processes before any alcohol can form. It is 100% safe for children, pregnant women, and anyone avoiding alcohol.",
    },
    {
      q: "How long can I store unopened and opened bottles?",
      a: "Unopened bottles remain fresh for up to 12 months when stored in a cool, dark place away from direct sunlight. Once a bottle is opened, we recommend sealing it with its natural cork, storing it in the refrigerator, and consuming it within 5 to 7 days for peak flavor profile.",
    },
    {
      q: "Do you ship your wines outside Coorg or Karnataka?",
      a: "Yes, we ship our premium fruit wines pan-India. Each bottle is wrapped in protective cushioning and shipped inside our signature thick wooden-straw cardboard box to ensure zero breakage during transit. Delivery typically takes 3-5 business days depending on your location.",
    },
    {
      q: "Are there any synthetic chemicals or preservatives added?",
      a: "Absolutely not. We do not add chemical preservatives (such as sulfur dioxide), synthetic food colorings, or artificial sweeteners. Our products are pasteurized using natural heat to preserve shelf life and are sealed with natural cork to ensure bottle integrity.",
    },
    {
      q: "What makes your wines a healthy option?",
      a: "Since our wines are made with raw organic jaggery or cane sugar, whole local fruits, and active spices (like ginger,Tulsi, and black pepper), they are naturally rich in Vitamin C, active antioxidants, and digestion-supporting fruit acids. They serve as an elegant digestif or celebratory beverage without the negative health impacts of alcohol.",
    },
  ];

  // Cinematic forest background
  const bgImage = "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80";

  return (
    <section 
      id="faq" 
      className="relative py-24 md:py-32 bg-cover bg-center border-b border-brand-cream/5 overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark overlay mask */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#090909]/95 via-black/88 to-[#090909]/95" />

      {/* Floating leaves */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-lg opacity-15"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 90 + 5}%`,
            }}
            animate={{
              y: [0, -35, 0],
              x: [0, 8, 0],
              rotate: [0, 15, 0]
            }}
            transition={{
              duration: Math.random() * 4 + 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2
            }}
          >
            🍃
          </motion.div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-gold mb-4 inline-block font-semibold">
            Common Questions
          </span>
          <h2 className="font-serif text-4xl md:text-6xl tracking-[0.05em] text-brand-cream uppercase font-light leading-tight">
            Queries & <span className="text-gold-gradient font-normal italic">Answers</span>
          </h2>
          <p className="text-brand-cream/70 text-sm md:text-base font-light tracking-wide mt-6 leading-[1.8]">
            Find immediate answers regarding our traditional brewing processes, shipping coverage, and ingredient wellness.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="border-b border-brand-cream/10 pb-4 transition-colors duration-300"
              >
                {/* Header Button */}
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between py-4 text-left group focus:outline-none"
                  data-hover="true"
                >
                  <span className="font-serif text-lg md:text-xl text-brand-cream group-hover:text-brand-gold transition-colors duration-300">
                    {faq.q}
                  </span>
                  <span className="ml-4 shrink-0 text-brand-gold">
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                {/* Collapsible Answer block */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-brand-cream/70 text-xs md:text-sm font-light leading-[1.8] pt-2 pb-4 pr-6">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
