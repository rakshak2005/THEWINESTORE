"use client";

import { motion } from "framer-motion";
import { Grape, Leaf, Mountain, ShoppingBag, Sparkles, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const promises = [
  { icon: Leaf, title: "100% Homemade", detail: "Made with love" },
  { icon: Grape, title: "Fresh fruits", detail: "Finest quality" },
  { icon: Mountain, title: "Made in Coorg", detail: "Naturally crafted" },
  { icon: Sparkles, title: "No alcohol", detail: "Pure & safe" },
];

const stats = [
  { value: "1500+", label: "Happy families", icon: Users },
  { value: "4.9", label: "Rating", icon: Sparkles },
  { value: "100%", label: "Natural ingredients", icon: Leaf },
  { value: "5+", label: "Fruit flavours", icon: Grape },
];

export default function Hero() {
  return (
    <section className="relative isolate min-h-[760px] overflow-hidden bg-[#090907] text-brand-cream lg:h-[100svh] lg:min-h-[760px]">
      <Image
        src="/hero_bg.png"
        alt="Sunrise over the Coorg hills"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[62%_center]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,9,6,0.96)_0%,rgba(8,9,6,0.87)_34%,rgba(8,9,6,0.32)_63%,rgba(8,9,6,0.12)_100%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#090907] via-transparent to-[#090907]/35" />

      <div className="pointer-events-none absolute inset-y-12 right-0 hidden w-[59%] overflow-hidden lg:block">
        <Image
          src="/premium_hero_bg.png"
          alt="Coorg Premium fruit wine bottle"
          width={1024}
          height={1024}
          priority
          sizes="60vw"
          className="absolute bottom-0 right-0 h-full w-auto max-w-none object-contain object-right-bottom opacity-95 [mask-image:linear-gradient(to_right,transparent_0%,black_22%)]"
        />
      </div>
      <div className="pointer-events-none absolute bottom-0 right-0 h-[62%] w-full bg-gradient-to-t from-[#090907] via-[#090907]/10 to-transparent" />

      <div className="relative mx-auto flex min-h-[760px] max-w-[1480px] flex-col px-6 pb-[205px] pt-28 sm:px-10 lg:h-full lg:min-h-0 lg:px-16 lg:pb-0 lg:pt-0">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1, delayChildren: 0.18 }}
          className="flex flex-1 flex-col justify-center lg:absolute lg:left-16 lg:top-[142px] lg:block xl:left-[max(4rem,calc((100vw-1480px)/2))]"
        >
          <motion.div variants={reveal} transition={{ duration: 0.55 }} className="mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-brand-gold/55 bg-[#1b160b]/45 px-3.5 py-2 text-brand-gold backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-gold shadow-[0_0_10px_rgba(199,165,74,0.9)]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.19em]">Handcrafted in Coorg · 100% non-alcoholic</span>
          </motion.div>

          <motion.h1 variants={reveal} transition={{ duration: 0.65 }} className="max-w-3xl font-serif text-[clamp(3rem,3.7vw,4.5rem)] font-normal uppercase leading-[0.97] tracking-[-0.035em] text-[#f9f3e9]">
            Crafted by <span className="text-brand-gold">nature.</span><br />
            Bottled with<br />
            <span className="text-brand-gold">tradition.</span>
          </motion.h1>

          <motion.p variants={reveal} transition={{ duration: 0.6 }} className="mt-5 max-w-[520px] text-sm leading-7 text-[#f9f3e9]/85 sm:text-[0.98rem] sm:leading-7">
            Handcrafted in the hills of Coorg using fresh seasonal fruits, traditional recipes, and absolutely no alcohol. Every bottle is made in small batches for authentic taste.
          </motion.p>

          <motion.div variants={reveal} transition={{ duration: 0.6 }} className="mt-6 flex flex-wrap gap-4">
            <Link href="#collection" className="group inline-flex items-center gap-3 rounded-full bg-[#e3bb46] px-6 py-3.5 text-xs font-extrabold tracking-[0.13em] text-[#130f08] transition hover:bg-[#f9f3e9]">
              <Grape className="h-4 w-4" />
              EXPLORE COLLECTION
              <span className="transition-transform group-hover:translate-x-0.5">↗</span>
            </Link>
            <Link href="#order" className="inline-flex items-center gap-3 rounded-full border border-brand-gold/80 bg-black/20 px-6 py-3.5 text-xs font-extrabold tracking-[0.13em] text-brand-gold backdrop-blur-sm transition hover:bg-brand-gold hover:text-[#130f08]">
              <ShoppingBag className="h-4 w-4" />
              ORDER NOW
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="grid grid-cols-2 gap-x-5 gap-y-5 border-t border-brand-cream/15 pt-5 sm:grid-cols-4 lg:absolute lg:bottom-[108px] lg:left-16 lg:max-w-[770px] lg:border-t-0 lg:pt-0 xl:left-[max(4rem,calc((100vw-1480px)/2))]"
        >
          {promises.map(({ icon: Icon, title, detail }) => (
            <div key={title} className="flex items-center gap-2.5 border-brand-cream/15 sm:border-r sm:pr-4 last:border-0">
              <Icon className="h-5 w-5 shrink-0 text-brand-gold" strokeWidth={1.5} />
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-brand-cream">{title}</p>
                <p className="mt-1 text-[10px] text-brand-cream/65">{detail}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.95 }}
        className="absolute inset-x-0 bottom-0 border-t border-brand-cream/10 bg-[#080907]/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-[1480px] flex-col gap-5 px-6 py-5 sm:px-10 lg:h-[92px] lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-3">
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:flex sm:divide-x sm:divide-brand-cream/15">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3 sm:px-6 sm:first:pl-0">
                <Icon className="h-5 w-5 text-brand-gold" strokeWidth={1.5} />
                <div>
                  <p className="font-serif text-xl leading-none text-brand-gold">{value}</p>
                  <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.12em] text-brand-cream/70">{label}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 self-end lg:self-auto">
            <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-brand-cream/60">Follow us</span>
            <div className="h-px w-5 bg-brand-gold/50" />
            <span className="text-xs text-brand-gold">Instagram</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
