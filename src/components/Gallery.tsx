"use client";

import { motion } from "framer-motion";

export default function Gallery() {
  const images = [
    {
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80",
      title: "Misty Madikeri Hills",
      tag: "Source of Nature",
      span: "md:col-span-2 md:row-span-2",
    },
    {
      url: "https://images.unsplash.com/photo-1533604905376-56f10ef9b7c2?auto=format&fit=crop&w=600&q=80",
      title: "Sun-Ripened Vines",
      tag: "Highland Harvest",
      span: "",
    },
    {
      url: "https://images.unsplash.com/photo-1516594915697-87eb3b1c14ea?auto=format&fit=crop&w=600&q=80",
      title: "Aged Wood Casks",
      tag: "Slow Matured",
      span: "",
    },
    {
      url: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
      title: "Artisanal Selection",
      tag: "Bottled Craft",
      span: "md:col-span-2",
    },
    {
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80",
      title: "Pristine Coorg Forests",
      tag: "Wild Ingredients",
      span: "",
    },
    {
      url: "https://images.unsplash.com/photo-1543257580-7269da773bf5?auto=format&fit=crop&w=600&q=80",
      title: "Shared Moments",
      tag: "Family Toast",
      span: "",
    },
  ];

  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-bg-light border-b border-brand-cream/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-wine-red mb-4 inline-block font-semibold">
            Visual Vignettes
          </span>
          <h2 className="font-serif text-4xl md:text-6xl tracking-[0.05em] text-text-dark uppercase font-light leading-tight">
            Inspired by <span className="text-wine-gradient font-normal italic">Coorg</span>
          </h2>
          <p className="text-text-dark/70 text-sm md:text-base font-light tracking-wide mt-6 leading-relaxed">
            Take a visual tour through our pristine high-altitude orchards, traditional wood casks, and natural landscapes.
          </p>
        </div>

        {/* Premium Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              className={`relative overflow-hidden rounded-sm group border border-black/5 hover:border-wine-red/30 transition-colors duration-500 ${img.span || ""}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: idx * 0.1 }}
            >
              {/* Image element */}
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none brightness-[0.75] group-hover:brightness-[0.85]"
                loading="lazy"
              />

              {/* Hover overlay gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 group-hover:opacity-80 transition-opacity duration-500" />

              {/* Content descriptors */}
              <div className="absolute bottom-6 left-6 z-10">
                <span className="text-[9px] tracking-[0.2em] uppercase text-brand-gold font-medium mb-1 block">
                  {img.tag}
                </span>
                <h3 className="font-serif text-lg tracking-wide text-brand-cream font-light uppercase">
                  {img.title}
                </h3>
              </div>

              {/* Glimmer border line animation */}
              <div className="absolute top-0 left-0 w-full h-full border border-wine-red/10 group-hover:border-wine-red/30 pointer-events-none transition-colors duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
