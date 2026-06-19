import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Packages from "@/components/Packages";
import Gallery from "@/components/Gallery";
import Reviews from "@/components/Reviews";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SplatterDivider from "@/components/SplatterDivider";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <SplatterDivider />
        <Packages />
        <SplatterDivider flip />
        <Gallery />
        <SplatterDivider />
        <Reviews />
        <SplatterDivider flip />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
