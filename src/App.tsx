import { ReactNode } from "react";
import Hero from "./components/Hero";
import Header from "./components/Header";
import About from "./components/About";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Differentials from "./components/Differentials";
import FAQ from "./components/FAQ";
import MapSection from "./components/MapSection";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import RealTimeProof from "./components/RealTimeProof";
import PopupForm from "./components/PopupForm";

function App() {
  return (
    <div className="relative min-h-screen font-sans font-light bg-jbl-bg text-jbl-text overflow-x-hidden">
      <h1 className="sr-only">Home Renovation in Boca Raton, FL | JBL Renovation</h1>
      
      <Header />
      
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Testimonials />
        <Differentials />
        <FAQ />
        <MapSection />
      </main>

      <Footer />
      
      {/* Absolute / Fixed Elements */}
      <FloatingWhatsApp />
      <RealTimeProof />
      <PopupForm />
    </div>
  );
}

export default App;
