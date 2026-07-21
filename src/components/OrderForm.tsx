"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { MessageSquare, Calendar, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { productsData } from "./ProductShowcase";

// Replace with target WhatsApp contact phone number (including country code, without +, spaces, or dashes)
const WHATSAPP_PHONE_NUMBER = "919606182229";

export interface OrderFormValues {
  name: string;
  phone: string;
  wine: string;
  quantity: number;
  city: string;
  notes: string;
}

interface OrderFormProps {
  preselectedWine: string;
  onWineSelected: (wineName: string) => void;
}

export default function OrderForm({ preselectedWine, onWineSelected }: OrderFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormValues>({
    defaultValues: {
      wine: "",
      quantity: 1,
      notes: "Please contact me.",
    },
  });

  // Watch for preselected wine changes from other components (like product cards)
  useEffect(() => {
    if (preselectedWine) {
      setValue("wine", preselectedWine);
    }
  }, [preselectedWine, setValue]);

  const onSubmit = (data: OrderFormValues) => {
    // Generate formatted WhatsApp message text
    const message = `Hello Homemade Wines,

I would like to order.

Name:
${data.name}

Phone:
${data.phone}

Wine:
${data.wine}

Quantity:
${data.quantity} Bottle${data.quantity > 1 ? "s" : ""}

City:
${data.city}

Notes:
${data.notes}`;

    // Encode message for URI safety
    const encodedMessage = encodeURIComponent(message);
    
    // Construct WhatsApp link
    const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodedMessage}`;
    
    // Open in new tab
    window.open(whatsappUrl, "_blank");
  };

  // Cinematic sunset forest background
  const bgImage = "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80";

  return (
    <section 
      id="order" 
      className="relative py-24 md:py-32 bg-cover bg-center border-b border-brand-cream/5 overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark overlay mask */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#090909]/95 via-black/85 to-[#090909]/95" />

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

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Form detail markers */}
          <div className="lg:col-span-5">
            <span className="text-xs md:text-sm tracking-[0.3em] uppercase text-brand-gold mb-4 inline-block font-semibold">
              Reserve Your Blend
            </span>
            <h2 className="font-serif text-4xl md:text-6xl tracking-[0.05em] text-brand-cream uppercase font-light leading-tight mb-8">
              Experience <br />
              <span className="text-gold-gradient font-normal italic">Highland Purity</span>
            </h2>
            <p className="text-brand-cream/70 text-xs md:text-sm font-light tracking-wide leading-[1.8] mb-8">
              We ship fresh, hand-packed batches directly from our cellar in Madikeri to your doorstep. Complete the form and hit checkout to confirm your selection with our cellar master via WhatsApp.
            </p>

            {/* Benefit markers */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-sm border border-brand-gold/25 flex items-center justify-center bg-brand-gold/5 text-brand-gold shrink-0">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <h4 className="font-serif text-sm text-brand-cream tracking-wide uppercase font-semibold">No Pre-Payment Required</h4>
                  <p className="text-[11px] text-brand-cream/60 font-light leading-relaxed mt-1">
                    Confirm your shipping details on chat. Pay securely via UPI, Bank Transfer or cash on delivery.
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-sm border border-brand-gold/25 flex items-center justify-center bg-brand-gold/5 text-brand-gold shrink-0">
                  <Calendar size={18} />
                </div>
                <div>
                  <h4 className="font-serif text-sm text-brand-cream tracking-wide uppercase font-semibold">Fresh Cellar Dispatch</h4>
                  <p className="text-[11px] text-brand-cream/60 font-light leading-relaxed mt-1">
                    All bottles are packed with fresh straw packing, natural corks, and shipped within 24 hours.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Order Form */}
          <div className="lg:col-span-7 w-full">
            <div className="glassmorphism p-8 md:p-12 rounded-sm border border-brand-gold/20 relative glow-card hover:bg-[#121212]/40 transition-all duration-300">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                
                {/* Name */}
                <div className="flex flex-col">
                  <label htmlFor="name" className="text-[10px] tracking-[0.2em] uppercase text-brand-gold font-semibold mb-2">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    {...register("name", { required: "Name is required" })}
                    className="bg-bg-dark border border-brand-cream/10 rounded-sm px-4 py-3 text-xs tracking-wider text-brand-cream focus:outline-none focus:border-brand-gold transition-colors duration-300 placeholder:text-brand-cream/20"
                  />
                  {errors.name && (
                    <span className="text-red-500 text-[10px] tracking-wider mt-1">{errors.name.message}</span>
                  )}
                </div>

                {/* Phone & City (Grid) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="flex flex-col">
                    <label htmlFor="phone" className="text-[10px] tracking-[0.2em] uppercase text-brand-gold font-semibold mb-2">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      placeholder="e.g. +91 9876543210"
                      {...register("phone", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^[0-9+\s-]{10,15}$/,
                          message: "Please enter a valid phone number",
                        },
                      })}
                      className="bg-bg-dark border border-brand-cream/10 rounded-sm px-4 py-3 text-xs tracking-wider text-brand-cream focus:outline-none focus:border-brand-gold transition-colors duration-300 placeholder:text-brand-cream/20"
                    />
                    {errors.phone && (
                      <span className="text-red-500 text-[10px] tracking-wider mt-1">{errors.phone.message}</span>
                    )}
                  </div>

                  {/* City */}
                  <div className="flex flex-col">
                    <label htmlFor="city" className="text-[10px] tracking-[0.2em] uppercase text-brand-gold font-semibold mb-2">
                      Delivery City
                    </label>
                    <input
                      id="city"
                      type="text"
                      placeholder="e.g. Bangalore, Mysore"
                      {...register("city", { required: "Delivery city is required" })}
                      className="bg-bg-dark border border-brand-cream/10 rounded-sm px-4 py-3 text-xs tracking-wider text-brand-cream focus:outline-none focus:border-brand-gold transition-colors duration-300 placeholder:text-brand-cream/20"
                    />
                    {errors.city && (
                      <span className="text-red-500 text-[10px] tracking-wider mt-1">{errors.city.message}</span>
                    )}
                  </div>
                </div>

                {/* Wine Choice & Quantity (Grid) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Wine Select */}
                  <div className="flex flex-col md:col-span-2">
                    <label htmlFor="wine" className="text-[10px] tracking-[0.2em] uppercase text-brand-gold font-semibold mb-2">
                      Select Wine Blend
                    </label>
                    <select
                      id="wine"
                      {...register("wine", { required: "Please select a wine" })}
                      onChange={(e) => onWineSelected(e.target.value)}
                      className="bg-bg-dark border border-brand-cream/10 rounded-sm px-4 py-3 text-xs tracking-wider text-brand-cream focus:outline-none focus:border-brand-gold transition-colors duration-300 cursor-pointer"
                    >
                      <option value="" disabled className="bg-bg-dark">Choose a vintage...</option>
                      {productsData.map((prod) => (
                        <option key={prod.id} value={prod.name} className="bg-bg-dark text-brand-cream">
                          {prod.emoji} {prod.name}
                        </option>
                      ))}
                    </select>
                    {errors.wine && (
                      <span className="text-red-500 text-[10px] tracking-wider mt-1">{errors.wine.message}</span>
                    )}
                  </div>

                  {/* Quantity */}
                  <div className="flex flex-col">
                    <label htmlFor="quantity" className="text-[10px] tracking-[0.2em] uppercase text-brand-gold font-semibold mb-2">
                      Quantity (Bottles)
                    </label>
                    <input
                      id="quantity"
                      type="number"
                      min="1"
                      max="100"
                      {...register("quantity", {
                        required: "Required",
                        min: { value: 1, message: "Min 1 bottle" },
                      })}
                      className="bg-bg-dark border border-brand-cream/10 rounded-sm px-4 py-3 text-xs tracking-wider text-brand-cream focus:outline-none focus:border-brand-gold transition-colors duration-300"
                    />
                    {errors.quantity && (
                      <span className="text-red-500 text-[10px] tracking-wider mt-1">{errors.quantity.message}</span>
                    )}
                  </div>

                </div>

                {/* Special Notes */}
                <div className="flex flex-col">
                  <label htmlFor="notes" className="text-[10px] tracking-[0.2em] uppercase text-brand-gold font-semibold mb-2">
                    Special Notes / Delivery Details
                  </label>
                  <textarea
                    id="notes"
                    rows={4}
                    placeholder="Enter special delivery notes or instructions..."
                    {...register("notes")}
                    className="bg-bg-dark border border-brand-cream/10 rounded-sm px-4 py-3 text-xs tracking-wider text-brand-cream focus:outline-none focus:border-brand-gold transition-colors duration-300 placeholder:text-brand-cream/20 resize-none"
                  />
                </div>

                {/* Submit CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-brand-gold text-bg-dark hover:bg-wine-red hover:text-brand-cream hover:border-wine-red text-xs tracking-[0.25em] uppercase font-bold transition-all duration-300 rounded-full shadow-xl shadow-brand-gold/10 flex items-center justify-center space-x-2 border border-brand-gold"
                  data-hover="true"
                >
                  <MessageSquare size={16} className="shrink-0" />
                  <span>Order on WhatsApp</span>
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
