"use client";

import { motion } from "framer-motion";

export default function Story() {
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const }
    }
  };

  const timelineSteps = [
    {
      year: "The Legacy",
      title: "Traditional Coorg Recipe",
      description: "Passed down through generations in Madikeri, our recipes capture the rich heritage of fermenting mountain fruits naturally.",
    },
    {
      year: "The Source",
      title: "Fresh Highlands Harvest",
      description: "We pick premium, sun-ripened grapes, pineapples, wild nellikai, and villedelle directly from local farms nestled in Coorg's misty hills.",
    },
    {
      year: "The Brew",
      title: "Non-Alcoholic Fermentation",
      description: "Our proprietary aging process breaks down natural fruit sugars without creating alcohol, preserving minerals, active enzymes, and raw fruit health.",
    },
  ];

  // Cinematic rustic winery barrels background
  const bgImage = "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=1920&q=80";

  return (
    <section 
      id="story" 
      className="relative py-24 md:py-32 overflow-hidden bg-cover bg-center border-b border-brand-cream/5"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark overlay mask */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#090909]/95 via-[#1c0f12]/82 to-[#090909]/95" />

      {/* Floating Leaves/Particles */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-xl opacity-20"
            style={{
              top: `${Math.random() * 80 + 10}%`,
              left: `${Math.random() * 90 + 5}%`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              rotate: [0, 20, 0]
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Rich storytelling copy */}
          <motion.div 
            className="lg:col-span-5 flex flex-col justify-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
          >
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-gold mb-4 inline-block font-semibold">
              Our Beginnings
            </span>
            <h2 className="font-serif text-4xl md:text-6xl tracking-[0.05em] text-brand-cream uppercase font-light leading-tight mb-8">
              Rooted in the <br />
              <span className="text-gold-gradient font-normal italic">Misty Hills of Coorg</span>
            </h2>
            
            <p className="text-brand-cream/80 text-sm md:text-base font-light tracking-wide leading-[1.8] mb-6">
              Our winery is born in Madikeri, where the air is rich with morning fog and the soils are fertile. Inspired by age-old Coorg household recipes, we crafted a brand that honors tradition while keeping it accessible to everyone.
            </p>
            
            <p className="text-brand-cream/70 text-xs md:text-sm font-light tracking-wide leading-[1.8] mb-8 border-l-2 border-brand-gold/30 pl-4 italic">
              "We believe nature has its own rhythm. We don't rush our process, nor do we compromise on health. That's why our wines are entirely free from alcohol, yet contain the rich complexity and warmth of traditional wood fermentation."
            </p>

            {/* Vintage style wood signature emblem */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full border border-brand-gold/30 flex items-center justify-center text-brand-gold font-serif text-sm">
                Coorg
              </div>
              <div>
                <h4 className="font-serif text-sm text-brand-cream tracking-[0.1em] uppercase font-semibold">Homemade Wines</h4>
                <p className="text-[10px] text-brand-gold/60 tracking-[0.2em] uppercase font-medium">Original Family Recipe</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium timeline cards */}
          <div className="lg:col-span-7 space-y-8">
            {timelineSteps.map((step, idx) => (
              <motion.div
                key={step.year}
                className="glow-card glassmorphism p-8 md:p-10 rounded-sm relative flex flex-col md:flex-row gap-6 md:gap-8 items-start group hover:bg-[#121212]/40 transition-all duration-300"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
              >
                {/* Year Badge */}
                <div className="text-brand-gold font-serif text-lg tracking-[0.15em] border-b border-brand-gold/20 pb-2 md:border-b-0 md:pb-0 md:text-xl font-semibold shrink-0 uppercase">
                  {step.year}
                </div>

                <div className="flex-grow">
                  <h3 className="font-serif text-lg md:text-xl tracking-wide text-brand-cream mb-3 group-hover:text-brand-gold transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-brand-cream/70 text-xs md:text-sm font-light tracking-wide leading-[1.8]">
                    {step.description}
                  </p>
                </div>

                {/* Subtle light glimmers inside card */}
                <div className="absolute top-0 right-0 w-[80px] h-[80px] bg-brand-gold/5 rounded-full blur-[30px] pointer-events-none group-hover:bg-brand-gold/10 transition-colors duration-300" />
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
