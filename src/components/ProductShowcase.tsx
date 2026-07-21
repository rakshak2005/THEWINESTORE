"use client";

import { motion } from "framer-motion";
import { WineProduct } from "@/types/wine";
import { ArrowDown, Wine, Sparkles, Heart } from "lucide-react";

// Export products so other files (like the checkout form) can read them
export const productsData: WineProduct[] = [
  {
    id: "grape",
    name: "Classic Grape Wine",
    emoji: "🍇",
    color: "#5A0E1B", // Dark Wine Red
    bottleColor: "#3E0A13",
    accentColor: "rgba(90, 14, 27, 0.4)",
    tagline: "The Ancient Classic",
    description: "Deep, rich, and velvety. Made from selected dark highland grapes fermented with traditional spices.",
    ingredients: ["Highland Black Grapes", "Spiced Cardamom", "Cinnamon", "Wild Forest Honey", "Spring Water"],
    tasteNotes: ["Full-bodied", "Subtle clove undertones", "Oak-aged warmth", "Rich berry finish"],
    occasions: ["Family dinners", "Winter celebrations", "Festive gifting"],
    benefits: ["Rich in active Resveratrol", "Promotes cardiovascular health", "Aids digestion"],
    servingRecs: "Serve chilled at 15°C (59°F) in a wide-bowl red wine glass. Pairs wonderfully with dark chocolate or roasted chestnuts.",
    story: "Passed down through generations of Coorg brewers, our Classic Grape Wine uses premium dark-skinned grapes harvested at the base of Madikeri hills. Fermented in small wooden barrels, it captures the warm, spicy undertones characteristic of Coorg winter celebrations.",
  },
  {
    id: "pineapple",
    name: "Tropical Pineapple Wine",
    emoji: "🍍",
    color: "#D48C2B", // Amber Orange/Yellow
    bottleColor: "#5E4D1A",
    accentColor: "rgba(199, 165, 74, 0.4)",
    tagline: "Sun-Drenched Nectar",
    description: "Bright, sweet-tart, and aromatic. A golden liquid captured from sun-ripened pineapples.",
    ingredients: ["Coorg Queen Pineapple", "Cloves", "Ginger Root", "Organic Cane Sugar", "Pure Mountain Spring Water"],
    tasteNotes: ["Crisp acidity", "Zesty ginger kick", "Tropical honey sweetness"],
    occasions: ["Summer luncheons", "Afternoon retreats", "Light cheese pairings"],
    benefits: ["High in Bromelain enzymes", "Assists digestion", "Anti-inflammatory support"],
    servingRecs: "Serve ice-cold at 8°C (46°F) in a slender flute. Garnish with a sprig of fresh mint or a slice of ginger.",
    story: "Sun-drenched pineapples are harvested during peak summer when their sugar content is highly concentrated. Infused with fresh ginger root, this blend offers a bright, tropical acidity that is refreshing and highly beneficial for digestive health.",
  },
  {
    id: "nellikai",
    name: "Immunity Nellikai Wine",
    emoji: "🥝",
    color: "#225A38", // Forest Green
    bottleColor: "#1B3B2B",
    accentColor: "rgba(18, 53, 36, 0.4)",
    tagline: "Highland Amla Tonic",
    description: "Tangy, herbal, and invigorating. Brewed with local wild gooseberries (Amla) for wellness.",
    ingredients: ["Wild Coorg Nellikai (Gooseberry)", "Black Pepper", "Fresh Tulsi Leaves", "Organic Jaggery", "Highland Spring Water"],
    tasteNotes: ["Sharp citrus tang", "Spicy black pepper finish", "Astringent herbal back-notes"],
    occasions: ["Daily wellness shot", "Post-meal digestif", "Monsoon health booster"],
    benefits: ["Powerhouse of Vitamin C", "Boosts cellular immunity", "Excellent digestive tonic"],
    servingRecs: "Serve slightly chilled (12°C/53°F) in small liqueur glasses. Best enjoyed as a 50ml shot after lunch.",
    story: "Nellikai (Amla) has been celebrated in Indian Ayurveda for millennia. We harvest wild gooseberries from the forest fringes of Madikeri and slowly age them with organic jaggery and Coorg black pepper to create a potent, immunity-boosting wellness wine.",
  },
  {
    id: "villedelle",
    name: "Forest Villedelle Wine",
    emoji: "🍒",
    color: "#B22222", // Ruby Red
    bottleColor: "#4E1515",
    accentColor: "rgba(165, 42, 42, 0.4)",
    tagline: "Rare Highland Berries",
    description: "Exquisite, balanced, and rare. Made from hand-gathered wild Villedelle berries from Coorg forests.",
    ingredients: ["Wild Villedelle Berries", "Rosemary sprigs", "Raw Forest Honey", "Spring Water"],
    tasteNotes: ["Sweet-tart balance", "Floral aroma", "Woody rosemary finish"],
    occasions: ["Exclusive anniversaries", "Thoughtful luxury gifting", "Sunset toasts"],
    benefits: ["Rich in active Anthocyanins", "Supports skin radiance", "Powerful cellular antioxidant"],
    servingRecs: "Serve chilled at 10°C (50°F) in a white wine glass. Pair with mild cheeses or fresh fruit platters.",
    story: "Villedelle is a rare wild berry native to the high forests of Coorg. Gathered in limited quantities by local gatherers, this fruit creates a beautiful ruby wine with rich floral aromatics, making it our most exclusive and sought-after blend.",
  },
];

interface ProductShowcaseProps {
  onSelectProduct: (product: WineProduct) => void;
  onOrderProduct: (productName: string) => void;
}

export default function ProductShowcase({ onSelectProduct, onOrderProduct }: ProductShowcaseProps) {
  // Cinematic full-bleed nature backgrounds matching each fruit wine
  const backgrounds = [
    "/classic-grape-vineyard.png", // Grape: custom Coorg vineyard
    "/pineapple_bg.png", // Pineapple: misty sunrise with majestic tree
    "/nellikai_bg.png", // Nellikai: dark dense tall forest
    "/villedelle_bg.png", // Villedelle: majestic twilight mountain range
  ];

  return (
    <section id="collection" className="relative bg-bg-dark">
      <div className="relative isolate overflow-hidden border-y border-brand-cream/10 bg-[#110d0a]">
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(199,165,74,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(199,165,74,0.1)_1px,transparent_1px)] [background-size:56px_56px]" />
        <div className="absolute -right-10 top-1/2 -translate-y-1/2 select-none font-serif text-[clamp(9rem,25vw,25rem)] leading-none tracking-[-0.1em] text-brand-gold/[0.06]">
          FRUIT
        </div>
        <div className="absolute -left-32 -top-36 h-96 w-96 rounded-full bg-wine-red/25 blur-[120px]" />

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="relative mx-auto flex min-h-[460px] max-w-7xl flex-col justify-center px-6 py-24 md:px-12"
        >
          <div className="mb-7 flex items-center gap-3 text-brand-gold">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brand-gold/40 bg-brand-gold/10">
              <Sparkles className="h-4 w-4" />
            </span>
            <span className="text-[10px] font-bold uppercase tracking-[0.28em]">The cellar collection</span>
          </div>

          <div className="grid items-end gap-8 lg:grid-cols-12">
            <h2 className="font-serif text-[clamp(3.8rem,8vw,8.5rem)] font-medium leading-[0.82] tracking-[-0.06em] text-brand-cream lg:col-span-8">
              Meet the<br />
              <em className="font-normal text-brand-gold">season in a bottle.</em>
            </h2>
            <div className="max-w-sm lg:col-span-4 lg:pb-2">
              <p className="text-sm leading-7 text-brand-cream/70 md:text-base">
                From deep grape to sunlit pineapple, each small-batch pour begins with fruit at its most expressive.
              </p>
              <div className="mt-7 flex items-center gap-4 text-brand-cream/60">
                <span className="font-serif text-3xl text-brand-gold">01</span>
                <span className="h-px w-16 bg-brand-gold/50" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Four signature pours</span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-brand-cream/50">
            <ArrowDown className="h-4 w-4 text-brand-gold" />
            Explore the collection
          </div>
        </motion.div>
      </div>

      {/* 4 Full-Bleed alternating panels */}
      {productsData.map((product, idx) => (
        <div
          key={product.id}
          className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-cover bg-center border-b border-brand-cream/5 py-16 md:py-20"
          style={{ backgroundImage: `url(${backgrounds[idx]})` }}
        >
          {/* Lighter, dynamic gradient overlay mask for maximum image brightness & text readability */}
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-black/85 via-black/60 to-black/85 lg:hidden" />
          <div
            className="absolute inset-0 z-0 hidden lg:block transition-all duration-500"
            style={{
              background: idx % 2 === 0
                ? "linear-gradient(90deg, rgba(10, 10, 10, 0.75) 0%, rgba(10, 10, 10, 0.4) 50%, rgba(10, 10, 10, 0.15) 100%)"
                : "linear-gradient(270deg, rgba(10, 10, 10, 0.75) 0%, rgba(10, 10, 10, 0.4) 50%, rgba(10, 10, 10, 0.15) 100%)"
            }}
          />

          {/* Floating Leaves/Particles */}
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
                  rotate: [0, 20, 0]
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

          {/* Panel Grid */}
          <div className="max-w-7xl mx-auto px-6 md:px-12 z-20 relative w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Wine Details (Alternating order on desktop) */}
            <motion.div
              className={`lg:col-span-6 flex flex-col items-start ${
                idx % 2 === 1 ? "lg:order-last" : ""
              }`}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-gold mb-3 inline-block font-semibold">
                {product.tagline}
              </span>
              <h2 className="font-serif text-3xl md:text-5xl tracking-[0.05em] text-brand-cream uppercase font-light leading-tight mb-6">
                {product.name}
              </h2>
              <p className="text-brand-cream/80 text-sm md:text-base font-light tracking-wide leading-[1.8] mb-8 text-justify">
                {product.description}
              </p>

              {/* Badges details grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-8">
                <div className="flex items-center space-x-3 p-4 bg-[#121212]/50 border border-brand-gold/10 rounded-sm">
                  <Wine className="w-5 h-5 text-brand-gold shrink-0" />
                  <div>
                    <h5 className="text-[10px] text-brand-gold uppercase tracking-[0.1em] font-semibold">Taste Profile</h5>
                    <p className="text-brand-cream/80 text-[11px] font-light leading-tight mt-0.5">{product.tasteNotes.join(", ")}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 bg-[#121212]/50 border border-brand-gold/10 rounded-sm">
                  <Heart className="w-5 h-5 text-brand-gold shrink-0" />
                  <div>
                    <h5 className="text-[10px] text-brand-gold uppercase tracking-[0.1em] font-semibold">Serving Occasion</h5>
                    <p className="text-brand-cream/80 text-[11px] font-light leading-tight mt-0.5">{product.occasions[0]}</p>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <button
                  onClick={() => onOrderProduct(product.name)}
                  className="px-8 py-3.5 bg-brand-gold text-bg-dark hover:bg-wine-red hover:text-brand-cream hover:border-wine-red text-xs tracking-[0.2em] uppercase font-bold transition-all duration-300 rounded-full border border-brand-gold shadow-lg shadow-brand-gold/5"
                  data-hover="true"
                >
                  Quick Order
                </button>
                <button
                  onClick={() => onSelectProduct(product)}
                  className="px-8 py-3.5 bg-transparent border border-brand-cream/30 hover:border-brand-gold hover:text-brand-gold text-brand-cream text-xs tracking-[0.2em] uppercase font-bold transition-colors duration-300 rounded-full"
                  data-hover="true"
                >
                  View Details
                </button>
              </div>
            </motion.div>

            {/* Right Column: Specular highlights Vector Bottle & Halo (Centered with layout offsets) */}
            <div className="lg:col-span-6 flex justify-center items-center relative py-6">
              {/* Luxury ambient light halo behind */}
              <div 
                className="absolute w-[200px] h-[200px] sm:w-[260px] sm:h-[260px] rounded-full blur-[80px] opacity-15 pointer-events-none animate-pulse"
                style={{ backgroundColor: product.color }}
              />

              <motion.div
                className="relative w-36 h-64 sm:w-44 sm:h-80 filter drop-shadow-[0_12px_25px_rgba(0,0,0,0.6)] cursor-pointer"
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                whileHover={{ scale: 1.05 }}
              >
                <svg className="w-full h-full" viewBox="0 0 100 250" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M50 15 C49 15 48 18 48 25 L48 65 C43 72 35 85 35 105 L35 220 C35 228 39 232 47 232 L53 232 C61 232 65 228 65 220 L65 105 C65 85 57 72 52 65 L52 25 C52 18 51 15 50 15 Z"
                    fill={product.bottleColor}
                    opacity="0.98"
                    stroke="#C7A54A"
                    strokeWidth="1.2"
                  />
                  <path d="M47 15 L53 15 L52 28 L48 28 Z" fill="#C7A54A" />
                  <rect x="38" y="125" width="24" height="65" fill="#F5F2EB" rx="1" stroke="#6D4C41" strokeWidth="0.5" />
                  <text x="50" y="145" fill="#5A0E1B" fontSize="6.5" fontFamily="Georgia" textAnchor="middle" fontWeight="bold">
                    {product.name.split(" ")[0]}
                  </text>
                  <text x="50" y="153" fill="#1C1A17" fontSize="4.5" textAnchor="middle" letterSpacing="0.2">
                    COORG
                  </text>
                  <circle cx="50" cy="165" r="2.5" fill="#C7A54A" />
                  
                  {/* specular highlights */}
                  <path d="M41 110 L41 215" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" opacity="0.22" />
                  <path d="M60 110 L60 215" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" opacity="0.35" />
                </svg>
              </motion.div>
            </div>

          </div>
        </div>
      ))}
    </section>
  );
}
