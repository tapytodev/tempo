"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonialsData } from "@/data/testimonials.data";

const tints = [
  "from-primary/30 to-transparent",
  "from-secondary/30 to-transparent",
  "from-tertiary/30 to-transparent",
  "from-neon/30 to-transparent",
];

export default function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-neon mb-4">
            <span className="h-px w-8 bg-neon" />
            {testimonialsData.eyebrow}
          </div>
          <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
            {testimonialsData.title}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonialsData.items.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className={`relative overflow-hidden rounded-3xl border border-border bg-card p-7 bg-gradient-to-br ${tints[i % tints.length]}`}
              style={{ transform: `rotate(${i % 2 === 0 ? "-0.4deg" : "0.4deg"})` }}
            >
              <Quote className="h-8 w-8 text-primary mb-4" strokeWidth={2.5} />
              <p className="text-base sm:text-lg leading-relaxed text-foreground/95 font-medium">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-6 pt-6 border-t border-border">
                <div className="font-display font-bold text-base">{t.name}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                  {t.role}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
