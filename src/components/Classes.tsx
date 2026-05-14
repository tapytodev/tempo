"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { classesData } from "@/data/classes.data";

const accentMap: Record<string, string> = {
  primary: "from-primary to-secondary",
  secondary: "from-secondary to-tertiary",
  tertiary: "from-tertiary to-primary",
  neon: "from-neon to-primary",
};

export default function Classes() {
  return (
    <section id="dersler" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-primary mb-4">
              <span className="h-px w-8 bg-primary" />
              {classesData.eyebrow}
            </div>
            <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight max-w-2xl">
              {classesData.title}
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground text-base sm:text-lg leading-relaxed">
            {classesData.description}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {classesData.items.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card aspect-[4/5]"
              style={{ transform: `rotate(${i % 2 === 0 ? "-0.5deg" : "0.5deg"})` }}
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-tr ${accentMap[c.accent] ?? accentMap.primary} opacity-50 mix-blend-multiply transition-opacity group-hover:opacity-30`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

              <div className="absolute top-4 right-4">
                <span className="rounded-full bg-background/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-wider">
                  {c.level}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="font-display font-extrabold text-3xl sm:text-4xl leading-none tracking-tight text-white mb-2">
                  {c.name}
                </h3>
                <p className="text-sm text-white/85 leading-snug">{c.tagline}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
