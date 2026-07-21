"use client";

import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // Cinematic nighttime vineyard backdrop
  const bgImage = "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1920&q=80";

  return (
    <footer 
      className="relative bg-cover bg-center border-t border-brand-cream/5 pt-16 pb-8 overflow-hidden text-brand-cream"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Dark overlay mask */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#090909]/92 via-black/85 to-[#090909]/98" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="md:col-span-2">
            <span className="font-serif text-2xl tracking-[0.2em] text-brand-cream uppercase block mb-4 font-bold">
              Homemade Wines
            </span>
            <p className="text-brand-cream/60 text-xs font-light tracking-wide leading-relaxed max-w-sm mb-6">
              Premium handcrafted non-alcoholic fruit wines inspired by the pristine forests and misty highlands of Madikeri, Coorg, Karnataka.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-8 h-8 rounded-full border border-brand-cream/10 hover:border-brand-gold hover:text-brand-gold flex items-center justify-center transition-colors duration-300 text-brand-cream"
                aria-label="Instagram handle"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a
                href="mailto:order@homemadewines.coorg"
                className="w-8 h-8 rounded-full border border-brand-cream/10 hover:border-brand-gold hover:text-brand-gold flex items-center justify-center transition-colors duration-300"
                aria-label="Email link"
              >
                <Mail size={14} />
              </a>
            </div>
          </div>

          {/* Location details */}
          <div>
            <h4 className="font-serif text-sm text-brand-gold tracking-[0.15em] uppercase mb-4 font-semibold">The Cellar</h4>
            <ul className="space-y-3 text-xs text-brand-cream/70 font-light">
              <li className="flex items-start space-x-2">
                <MapPin size={14} className="text-brand-gold shrink-0 mt-0.5" />
                <span>
                  Madikeri Highlands,<br />
                  Coorg District, Karnataka,<br />
                  India - 571201
                </span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-sm text-brand-gold tracking-[0.15em] uppercase mb-4 font-semibold">Inquiries</h4>
            <ul className="space-y-3 text-xs text-brand-cream/70 font-light">
              <li className="flex items-center space-x-2">
                <Phone size={14} className="text-brand-gold shrink-0" />
                <span>+91 9980838180</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={14} className="text-brand-gold shrink-0" />
                <span>order@homemadewines.coorg</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-cream/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-[10px] text-brand-cream/50 tracking-wider">
            &copy; {currentYear} Homemade Wines. All rights reserved. 
          </p>
          <p className="text-[9px] text-brand-cream/40 tracking-widest uppercase font-semibold">
            * 100% Non-Alcoholic, Fermented Natural Beverage
          </p>
        </div>
      </div>
    </footer>
  );
}
