import Link from "next/link";
import { Instagram, Music2, MessageCircle } from "lucide-react";
import { footerData } from "@/data/footer.data";

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Instagram: Instagram,
  TikTok: Music2,
  WhatsApp: MessageCircle,
};

export default function Footer() {
  return (
    <footer className="relative bg-background border-t border-border overflow-hidden">
      <div className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-32 right-1/4 h-96 w-96 rounded-full bg-secondary/20 blur-[140px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-10">
        <div className="grid md:grid-cols-4 gap-10 mb-16">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 mb-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-primary via-secondary to-tertiary text-white font-display font-extrabold">
                T
              </span>
              <span className="font-display font-extrabold text-2xl tracking-tight">
                {footerData.brand}
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm leading-relaxed">
              {footerData.tagline}
            </p>
            <div className="mt-6 flex gap-3">
              {footerData.social.map((s) => {
                const Icon = socialIcons[s.label] ?? MessageCircle;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-border hover:bg-gradient-to-br hover:from-primary hover:to-secondary hover:border-transparent transition-all"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {footerData.columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-bold text-sm uppercase tracking-[0.2em] mb-5 text-foreground">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-8 border-t border-border">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {footerData.brand}. Tüm hakları saklıdır.
          </p>
          <p className="text-xs text-muted-foreground/60">
            Powered by{" "}
            <a
              href="https://tapy.to"
              target="_blank"
              rel="noopener"
              className="hover:text-foreground transition-colors"
            >
              tapy.to
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
