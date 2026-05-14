"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { instructorsData } from "@/data/instructors.data";

export default function Instructors() {
  return (
    <section className="relative py-24 sm:py-32 bg-card/30">
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-secondary/20 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-tertiary mb-4">
            <span className="h-px w-8 bg-tertiary" />
            {instructorsData.eyebrow}
          </div>
          <h2 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
            {instructorsData.title}
          </h2>
          <p className="mt-6 text-muted-foreground text-base sm:text-lg max-w-xl">
            {instructorsData.description}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {instructorsData.items.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border mb-4">
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  className="object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              </div>
              <h3 className="font-display font-extrabold text-2xl tracking-tight">
                {p.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-primary uppercase tracking-wider">
                {p.role}
              </p>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {p.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
