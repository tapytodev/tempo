"use client";

import { motion } from "framer-motion";
import { Check, MessageCircle } from "lucide-react";
import { firstClassData } from "@/data/firstClass.data";
import { whatsappData } from "@/data/whatsapp.data";

export default function FirstClassCta() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-[2.5rem] border border-border bg-gradient-to-br from-primary via-secondary to-tertiary p-1"
        >
          <div className="relative rounded-[calc(2.5rem-4px)] bg-background px-8 sm:px-16 py-16 sm:py-24">
            <div className="absolute -top-40 -right-20 h-96 w-96 rounded-full bg-primary/40 blur-[120px]" />
            <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-tertiary/40 blur-[120px]" />

            <div className="relative grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-neon mb-5">
                  <span className="h-px w-8 bg-neon" />
                  {firstClassData.eyebrow}
                </div>
                <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
                  {firstClassData.title}
                </h2>
                <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-md leading-relaxed">
                  {firstClassData.description}
                </p>
              </div>

              <div>
                <ul className="space-y-4 mb-8">
                  {firstClassData.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-base text-foreground">{b}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={whatsappData.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 rounded-full bg-foreground text-background px-8 py-4 font-bold text-base hover:scale-105 transition-transform"
                >
                  <MessageCircle className="h-5 w-5" />
                  {firstClassData.ctaLabel}
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
