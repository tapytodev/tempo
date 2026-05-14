import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Classes from "@/components/Classes";
import Instructors from "@/components/Instructors";
import FirstClassCta from "@/components/FirstClassCta";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Classes />
        <Instructors />
        <FirstClassCta />
        <Testimonials />
        <Gallery />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
