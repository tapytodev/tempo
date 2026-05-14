"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ArrowDown } from "lucide-react";
import { heroData } from "@/data/hero.data";
import { whatsappData } from "@/data/whatsapp.data";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-20">
      {/* gradient blobs */}
      <div className="absolute -top-32 -left-32 h-[40rem] w-[40rem] rounded-full bg-primary/40 blur-[120px]" />
      <div className="absolute top-1/3 -right-32 h-[35rem] w-[35rem] rounded-full bg-secondary/50 blur-[140px]" />
      <div className="absolute bottom-0 left-1/3 h-[25rem] w-[25rem] rounded-full bg-tertiary/30 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-16 sm:pt-24 pb-12">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          {/* LEFT: editorial type */}
          <div className="lg:col-span-7 relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/50 backdrop-blur px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-8"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
              {heroData.eyebrow}
            </motion.div>

            <h1 className="font-display font-extrabold leading-[0.9] tracking-tighter">
              {heroData.titleLines.map((line, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40, rotate: -3 }}
                  animate={{ opacity: 1, y: 0, rotate: 0 }}
                  transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: "easeOut" }}
                  className={`block text-[clamp(3rem,9vw,7rem)] ${
                    i === 0
                      ? "text-foreground"
                      : i === 1
                      ? "text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary -ml-1 sm:-ml-2"
                      : i === 2
                      ? "text-foreground italic ml-4 sm:ml-12"
                      : "text-transparent bg-clip-text bg-gradient-to-r from-tertiary to-neon ml-1 sm:ml-4"
                  }`}
                  style={{ display: "block" }}
                >
                  {line}
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="mt-8 max-w-xl text-base sm:text-lg text-muted-foreground leading-relaxed"
            >
              {heroData.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <a
                href={whatsappData.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_100%] hover:bg-[position:100%_0%] transition-all duration-500 px-7 py-4 text-base font-bold text-white"
              >
                <MessageCircle className="h-5 w-5" />
                {heroData.whatsappLabel}
              </a>
              <a
                href="#dersler"
                className="inline-flex items-center gap-2 rounded-full border-2 border-foreground/20 hover:border-foreground/60 px-6 py-4 text-base font-bold text-foreground transition-colors"
              >
                {heroData.secondaryLabel}
                <ArrowDown className="h-4 w-4" />
              </a>
            </motion.div>
          </div>

          {/* RIGHT: image with deco */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
              animate={{ opacity: 1, scale: 1, rotate: 2 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative aspect-[4/5] rounded-3xl overflow-hidden border-2 border-border"
            >
              <Image
                src={heroData.image}
                alt={heroData.imageAlt}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-tertiary/20 mix-blend-overlay" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 rounded-full bg-background/80 backdrop-blur px-4 py-2 text-xs font-bold uppercase tracking-wider">
                <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                CANLI · CUMA 20:00 ZUMBA PARTY
              </div>
            </motion.div>

            {/* floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20, rotate: -8 }}
              animate={{ opacity: 1, y: 0, rotate: -6 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="absolute -top-4 -left-6 sm:-left-10 rounded-full bg-neon px-5 py-3 font-display font-extrabold text-sm sm:text-base text-background"
            >
              İLK DERS · ÜCRETSİZ
            </motion.div>
          </div>
        </div>
      </div>

      {/* marquee */}
      <div className="relative border-y border-border bg-foreground text-background overflow-hidden py-5">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="flex gap-12 whitespace-nowrap font-display font-extrabold text-3xl sm:text-5xl uppercase"
        >
          {[...heroData.marquee, ...heroData.marquee, ...heroData.marquee].map((w, i) => (
            <span key={i} className="flex items-center gap-12">
              {w}
              <span className="text-primary">✦</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
