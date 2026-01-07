import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Clients from "@/components/Clients";
import MapLocations from "@/components/MapLocations";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <Services />
      <About />
      <Clients />
      <MapLocations />
      <Footer />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/5515988356242"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Fale conosco no WhatsApp"
      >
        <i className="ph-fill ph-whatsapp-logo"></i>
      </a>
    </main>
  );
}
