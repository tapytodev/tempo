import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Instructors from "@/components/Instructors";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { aboutData } from "@/data/about.data";

export const metadata = {
  title: "Hakkımızda",
  description:
    "Tempo Studio Kadıköy Moda'da 2019'dan beri dans ediyor. Beden tipinden bağımsız, yargısız, ritimle dolu bir alan.",
};

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main className="pt-24">
        {/* HERO */}
        <section className="relative overflow-hidden py-20 sm:py-28">
          <div className="absolute top-10 -left-32 h-96 w-96 rounded-full bg-primary/30 blur-[120px]" />
          <div className="absolute bottom-0 -right-20 h-96 w-96 rounded-full bg-secondary/30 blur-[120px]" />
          <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
            <div className="text-xs font-bold uppercase tracking-[0.25em] text-primary mb-5">
              {aboutData.hero.eyebrow}
            </div>
            <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-8xl leading-[0.9] tracking-tighter">
              {aboutData.hero.title.split(" ").map((w, i) => (
                <span
                  key={i}
                  className={
                    i === 2
                      ? "italic text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-tertiary"
                      : ""
                  }
                >
                  {w}{" "}
                </span>
              ))}
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-muted-foreground leading-relaxed">
              {aboutData.hero.intro}
            </p>
          </div>
        </section>

        {/* STATS */}
        <section className="border-y border-border bg-card/30">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {aboutData.stats.map((s) => (
              <div key={s.label} className="text-center sm:text-left">
                <div className="font-display font-extrabold text-5xl sm:text-6xl text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary leading-none">
                  {s.value}
                </div>
                <div className="mt-2 text-xs sm:text-sm text-muted-foreground uppercase tracking-wider">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* STORY */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-10">
              {aboutData.story.title}
            </h2>
            <div className="space-y-6">
              {aboutData.story.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={`leading-relaxed ${i === 0 ? "text-xl sm:text-2xl text-foreground font-medium" : "text-base sm:text-lg text-muted-foreground"}`}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* VALUES */}
        <section className="py-24 sm:py-32 bg-card/30 border-y border-border">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-14">
              {aboutData.values.title}
            </h2>
            <div className="grid md:grid-cols-3 gap-5">
              {aboutData.values.items.map((v, i) => (
                <div
                  key={v.title}
                  className="relative overflow-hidden rounded-3xl border border-border bg-background p-8"
                >
                  <div
                    className={`absolute top-0 left-0 right-0 h-1.5 ${i === 0 ? "bg-primary" : i === 1 ? "bg-secondary" : "bg-tertiary"}`}
                  />
                  <div className="font-display font-extrabold text-7xl text-muted/40 mb-4">
                    0{i + 1}
                  </div>
                  <h3 className="font-display font-bold text-2xl mb-3">{v.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{v.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INSTRUCTORS */}
        <Instructors />

        {/* STUDIO IMAGES */}
        <section className="py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="max-w-2xl mb-12">
              <h2 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight mb-4">
                {aboutData.studioImages.title}
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                {aboutData.studioImages.description}
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {aboutData.studioImages.items.map((it, i) => (
                <div
                  key={i}
                  className="relative aspect-[3/4] rounded-2xl overflow-hidden border border-border"
                  style={{ transform: `rotate(${i % 2 === 0 ? "-1deg" : "1deg"})` }}
                >
                  <Image src={it.image} alt={it.caption} fill className="object-cover" />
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
