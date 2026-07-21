"use client";

import { motion } from "framer-motion";
import { Leaf, ShieldCheck, Ban, Award, Flame, MapPin, Heart } from "lucide-react";

export default function WhyChooseUs() {
  const cards = [
    {
      icon: <Leaf className="w-6 h-6 text-brand-gold" />,
      title: "100% Sun-Ripened Fruits",
      description: "Directly sourced from clean pesticide-free farms in Coorg. Premium natural sweetness without added artificial syrups.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-brand-gold" />,
      title: "0.0% Alcohol Content",
      description: "Carefully matured to deliver all the complex flavors, notes, and aromas of fine wine without any alcohol content.",
    },
    {
      icon: <Ban className="w-6 h-6 text-brand-gold" />,
      title: "No Added Chemicals",
      description: "No chemical additives, sulfur dioxide, artificial colors, or synthetics. Clean nature-to-bottle purity.",
    },
    {
      icon: <Award className="w-6 h-6 text-brand-gold" />,
      title: "Traditional Family Recipe",
      description: "Our signature formulas rely on ancestral fermentation processes passed down through generations in Madikeri.",
    },
    {
      icon: <Flame className="w-6 h-6 text-brand-gold" />,
      title: "Slow Micro-Batch Crafting",
      description: "Brewed in small, wood-finished vessels. This meticulous control guarantees top quality, aroma, and consistency.",
    },
    {
      icon: <MapPin className="w-6 h-6 text-brand-gold" />,
      title: "Made in Madikeri, Coorg",
      description: "Bottled directly at the source in the crisp, high-altitude mountain climate, capturing local wild yeasts and forest mist.",
    },
    {
      icon: <Heart className="w-6 h-6 text-brand-gold" />,
      title: "Antioxidant & Nutrient Rich",
      description: "Retains enzymes, natural fruit acids, and active polyphenols, promoting cellular health, immunity, and smooth digestion.",
    },
  ];

  // Cinematic forest/nature background
  const bgImage = "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1920&q=80";

  return (
    <section 
      id="why-us" 
      className="relative py-24 md:py-32 bg-cover bg-center border-b border-brand-cream/5 overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark overlay mask */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#090909]/95 via-black/85 to-[#090909]/95" />

      {/* Floating leaves */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-lg opacity-15"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 90 + 5}%`,
            }}
            animate={{
              y: [0, -40, 0],
              x: [0, 10, 0],
              rotate: [0, 15, 0]
            }}
            transition={{
              duration: Math.random() * 4 + 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 3
            }}
          >
            🍃
          </motion.div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-gold mb-4 inline-block font-semibold">
            The Golden Standard
          </span>
          <h2 className="font-serif text-4xl md:text-6xl tracking-[0.05em] text-brand-cream uppercase font-light leading-tight">
            Our Quality <span className="text-gold-gradient font-normal italic">Philosophy</span>
          </h2>
          <p className="text-brand-cream/70 text-sm md:text-base font-light tracking-wide mt-6 leading-[1.8]">
            Discover why our luxury non-alcoholic blends are appreciated by families, health-conscious gourmets, and fine gift-givers alike.
          </p>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {cards.map((card, idx) => (
            <motion.div
              key={card.title}
              className={`glow-card glassmorphism p-8 md:p-10 rounded-sm relative flex flex-col justify-between group transition-all duration-500 hover:-translate-y-1 hover:bg-[#121212]/40 ${
                idx === 6 ? "md:col-span-2 lg:col-span-1 border-brand-gold/15" : ""
              }`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
            >
              <div>
                {/* Icon wrapper */}
                <div className="w-12 h-12 rounded-sm border border-brand-gold/25 flex items-center justify-center mb-8 bg-brand-gold/5 group-hover:bg-brand-gold/15 transition-all duration-300">
                  {card.icon}
                </div>

                <h3 className="font-serif text-xl tracking-wide text-brand-cream mb-4 group-hover:text-brand-gold transition-colors duration-300 font-semibold">
                  {card.title}
                </h3>
                
                <p className="text-brand-cream/65 text-xs md:text-sm font-light tracking-wide leading-[1.8]">
                  {card.description}
                </p>
              </div>

              {/* Decorative faint glow */}
              <div className="absolute bottom-4 right-4 w-[60px] h-[60px] bg-brand-gold/5 rounded-full blur-[25px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
