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
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const Index = () => {
  React.useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out-cubic",
    });
  }, []);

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
