import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { contactData } from "@/data/contact.data";
import { MessageCircle, Phone, Mail, MapPin, Instagram, Music2 } from "lucide-react";

export const metadata = {
  title: "İletişim",
  description:
    "Tempo Studio Kadıköy Moda — telefon, e-posta, adres ve haftalık ders programı. İlk dersini ayırtmak için WhatsApp'tan yaz.",
};

const detailIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Telefon: Phone,
  "E-posta": Mail,
  Adres: MapPin,
};

const socialIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  Instagram: Instagram,
  TikTok: Music2,
};

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main className="pt-24">
        {/* HERO + WHATSAPP */}
        <section className="relative overflow-hidden py-16 sm:py-24">
          <div className="absolute -top-20 left-1/4 h-96 w-96 rounded-full bg-primary/30 blur-[120px]" />
          <div className="absolute bottom-0 -right-20 h-96 w-96 rounded-full bg-tertiary/30 blur-[120px]" />

          <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-5">
                {contactData.hero.eyebrow}
              </div>
              <h1 className="font-display font-extrabold text-5xl sm:text-7xl leading-[0.9] tracking-tighter">
                {contactData.hero.title}
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-md leading-relaxed">
                {contactData.hero.description}
              </p>
            </div>

            <a
              href={contactData.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-[2rem] border-2 border-[#25D366]/40 bg-gradient-to-br from-[#25D366]/20 via-background to-background p-8 sm:p-12 hover:border-[#25D366] transition-all"
            >
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[#25D366]/30 blur-3xl group-hover:bg-[#25D366]/50 transition-all" />
              <div className="relative flex items-start gap-5">
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
                  <MessageCircle className="h-8 w-8 fill-current" strokeWidth={1.5} />
                </span>
                <div>
                  <div className="font-display font-extrabold text-2xl sm:text-3xl leading-tight mb-2">
                    {contactData.whatsapp.label}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {contactData.whatsapp.sublabel}
                  </div>
                </div>
              </div>
            </a>
          </div>
        </section>

        {/* DETAILS */}
        <section className="py-16 border-y border-border bg-card/30">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid md:grid-cols-3 gap-5">
            {contactData.details.map((d) => {
              const Icon = detailIcons[d.label] ?? Phone;
              return (
                <a
                  key={d.label}
                  href={d.href}
                  target={d.label === "Adres" ? "_blank" : undefined}
                  rel={d.label === "Adres" ? "noopener noreferrer" : undefined}
                  className="group relative rounded-3xl border border-border bg-background p-7 hover:border-primary/60 transition-colors"
                >
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white mb-4">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-2">
                    {d.label}
                  </div>
                  <div className="font-display font-bold text-lg leading-snug group-hover:text-primary transition-colors">
                    {d.value}
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        {/* MAP + HOURS */}
        <section className="py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 relative aspect-[16/10] lg:aspect-auto rounded-3xl overflow-hidden border border-border">
              <iframe
                src={contactData.map.embedSrc}
                title="Tempo Studio konum"
                loading="lazy"
                className="absolute inset-0 h-full w-full grayscale-[20%]"
              />
            </div>
            <div className="rounded-3xl border border-border bg-card p-8">
              <h3 className="font-display font-extrabold text-2xl mb-6">
                {contactData.hours.title}
              </h3>
              <ul className="space-y-4">
                {contactData.hours.items.map((h) => (
                  <li
                    key={h.day}
                    className="flex items-center justify-between pb-4 border-b border-border last:border-0"
                  >
                    <span className="text-sm font-semibold">{h.day}</span>
                    <span className="text-sm text-muted-foreground font-mono">
                      {h.hours}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-border">
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground mb-3">
                  Sosyal
                </div>
                <div className="flex gap-2">
                  {contactData.social.map((s) => {
                    const Icon = socialIcons[s.label] ?? Instagram;
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 rounded-full bg-background border border-border px-4 py-2 text-xs font-semibold hover:border-primary transition-colors"
                      >
                        <Icon className="h-4 w-4" />
                        {s.handle}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SCHEDULE */}
        <section className="py-24 bg-card/30 border-y border-border">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-3xl mb-12">
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-4">
                {contactData.schedule.title}
              </h2>
              <p className="text-muted-foreground">{contactData.schedule.description}</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {contactData.schedule.days.map((day, i) => (
                <div
                  key={day.day}
                  className="rounded-3xl border border-border bg-background p-6"
                >
                  <div
                    className={`inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider mb-4 ${
                      i % 4 === 0
                        ? "bg-primary/15 text-primary"
                        : i % 4 === 1
                        ? "bg-secondary/15 text-secondary"
                        : i % 4 === 2
                        ? "bg-tertiary/15 text-tertiary"
                        : "bg-neon/15 text-neon"
                    }`}
                  >
                    {day.day}
                  </div>
                  <ul className="space-y-3">
                    {day.slots.map((s, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm">
                        <span className="font-mono font-bold text-foreground/70 shrink-0">
                          {s.time}
                        </span>
                        <span className="font-medium">{s.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
