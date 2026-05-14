"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { galleryData } from "@/data/gallery.data";

const spans = [
  "sm:col-span-2 sm:row-span-2",
  "",
  "",
  "sm:col-span-2",
  "",
  "sm:row-span-2",
  "",
  "",
];

export default function Gallery() {
  return (
    <section className="relative py-24 sm:py-32 bg-card/30">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-secondary mb-4">
              <span className="h-px w-8 bg-secondary" />
              {galleryData.eyebrow}
            </div>
            <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
              {galleryData.title}
            </h2>
          </div>
          <p className="max-w-md text-muted-foreground text-base sm:text-lg leading-relaxed">
            {galleryData.description}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 auto-rows-[180px] sm:auto-rows-[200px] gap-3">
          {galleryData.items.map((it, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.06 }}
              className={`group relative overflow-hidden rounded-2xl border border-border ${spans[i] ?? ""}`}
            >
              <Image
                src={it.image}
                alt={it.caption}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-3 left-3 right-3 text-xs font-bold uppercase tracking-wider text-white opacity-0 group-hover:opacity-100 transition-opacity">
                {it.caption}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
