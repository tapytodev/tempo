"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { navData } from "@/data/nav.data";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary via-secondary to-tertiary text-white font-display font-extrabold text-sm">
            T
          </span>
          <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight">
            {navData.logo}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navData.links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-semibold uppercase tracking-wider text-foreground/80 hover:text-foreground transition-colors"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href={navData.cta.href}
            className="rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-2.5 text-sm font-bold text-white hover:scale-105 transition-transform"
          >
            {navData.cta.label}
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex items-center justify-center h-10 w-10 rounded-full bg-muted text-foreground"
          aria-label="Menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <nav className="px-5 py-6 flex flex-col gap-1">
            {navData.links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-semibold uppercase tracking-wider border-b border-border"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href={navData.cta.href}
              onClick={() => setOpen(false)}
              className="mt-4 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-3 text-center text-sm font-bold text-white"
            >
              {navData.cta.label}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
