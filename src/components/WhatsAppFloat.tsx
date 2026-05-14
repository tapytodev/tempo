"use client";

import { MessageCircle } from "lucide-react";
import { whatsappData } from "@/data/whatsapp.data";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappData.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={whatsappData.label}
      className="fixed bottom-6 left-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] blur-xl opacity-60 group-hover:opacity-90 transition-opacity" />
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
      <span className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-[#25D366] text-white border-2 border-white/20 group-hover:scale-110 transition-transform">
        <MessageCircle className="h-7 w-7 sm:h-8 sm:w-8 fill-current" strokeWidth={1.5} />
      </span>
      <span className="absolute left-full ml-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-foreground text-background px-3 py-1.5 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        WhatsApp&apos;tan yaz
      </span>
    </a>
  );
}
