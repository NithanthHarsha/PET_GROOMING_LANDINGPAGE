import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingSocials from "@/components/FloatingSocials";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-brand-cream overflow-x-hidden flex flex-col">
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <Gallery />
      <Reviews />
      <About />
      <Contact />
      <Footer />
      <FloatingSocials />
    </div>
  );
}

