import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Innovation from "@/components/Innovation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />
      <Hero />
      <Stats />
      <About />
      <Services />
      <Process />
      <Projects />
      <Innovation />
      <Footer />
    </div>
  );
};

export default Index;
