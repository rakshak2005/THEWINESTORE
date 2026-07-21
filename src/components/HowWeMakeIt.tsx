"use client";

import { motion } from "framer-motion";

export default function HowWeMakeIt() {
  const steps = [
    {
      num: "01",
      title: "Handpicked Fruit Selection",
      desc: "Our journey begins in Coorg's highlands. We select only the plumpest, sun-ripened grapes, locally grown pineapples, wild nellikai, and handpicked villedelle berries, ensuring maximum natural juices and aroma.",
    },
    {
      num: "02",
      title: "Traditional Fermentation (0.0% Alc)",
      desc: "The fruits are gently crushed and placed in wood-finished fermentation casks. Using ambient temperatures and specialized recipes, the fruit juices undergo a natural aging phase that builds complex flavor profiles without producing alcohol.",
    },
    {
      num: "03",
      title: "Pure Artisan Filtration",
      desc: "Once fermentation reaches peak flavor notes, the liquid undergoes cold filtration through fine organic cloths to extract residues, creating a smooth, sediment-free, crystal-clear appearance.",
    },
    {
      num: "04",
      title: "Sterile High-Temp Bottling",
      desc: "To lock in nutrients, flavor, and freshness naturally without chemicals, the wine is hot-filled into sterilized dark-tinted bottles, which protect the blend from UV degradation.",
    },
    {
      num: "05",
      title: "Luxury Eco-Packaging",
      desc: "Each bottle is finished with a natural cork closure, hand-labeled, and packed in luxury cardboard boxes padded with natural pine wood straw, ready to be gifted or served.",
    },
  ];

  // Cinematic rustic winery wooden preparation background
  const bgImage = "https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&w=1920&q=80";

  return (
    <section 
      id="process" 
      className="relative py-24 md:py-32 bg-cover bg-center border-b border-brand-cream/5 overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark overlay mask */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#090909]/95 via-black/88 to-[#090909]/95" />

      {/* Floating Leaves/Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-lg opacity-15"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 90 + 5}%`,
              scale: Math.random() * 0.5 + 0.8
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 8, 0],
              rotate: [0, 15, 0]
            }}
            transition={{
              duration: Math.random() * 5 + 6,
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
        <div className="text-center max-w-3xl mx-auto mb-24">
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-gold mb-4 inline-block font-semibold">
            Behind the Scenes
          </span>
          <h2 className="font-serif text-4xl md:text-6xl tracking-[0.05em] text-brand-cream uppercase font-light leading-tight">
            Our Handcrafted <span className="text-gold-gradient font-normal italic">Artistry</span>
          </h2>
          <p className="text-brand-cream/70 text-sm md:text-base font-light tracking-wide mt-6 leading-[1.8]">
            From the misty orchards of Madikeri directly to your family glass—explore our non-alcoholic traditional fermentation timeline.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l border-brand-gold/25 max-w-4xl mx-auto pl-8 md:pl-16 space-y-16 py-4">
          {steps.map((step, idx) => (
            <motion.div
              key={step.num}
              className="relative group"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-150px" }}
              transition={{ duration: 0.8, delay: idx * 0.15 }}
            >
              {/* Timeline Dot/Number */}
              <div className="absolute -left-[45px] md:-left-[85px] top-0 w-8 h-8 md:w-10 md:h-10 rounded-full border border-brand-gold/40 bg-bg-dark flex items-center justify-center text-xs text-brand-gold tracking-[0.05em] font-serif group-hover:bg-brand-gold group-hover:text-bg-dark group-hover:border-brand-gold transition-all duration-500 shadow-md font-bold">
                {step.num}
              </div>

              <div className="glassmorphism p-8 rounded-sm glow-card hover:bg-[#121212]/40 transition-all duration-300">
                <h3 className="font-serif text-xl md:text-2xl tracking-wide text-brand-cream mb-4 group-hover:text-brand-gold transition-colors duration-300 font-semibold">
                  {step.title}
                </h3>
                <p className="text-brand-cream/70 text-xs md:text-sm font-light tracking-wide leading-[1.8]">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
