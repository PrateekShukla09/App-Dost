import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Laptop, Smartphone, Zap } from "lucide-react";
import { useEffect } from "react";

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 300], [0, 100]);
  const y2 = useTransform(scrollY, [0, 300], [0, -100]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#6366F1] via-[#8B5CF6] to-[#EC4899]">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
      
      {/* Floating Orbs with Parallax */}
      <motion.div 
        style={{ y: y1, opacity }}
        className="absolute top-20 left-10 w-72 h-72 bg-cyan-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"
      ></motion.div>
      <motion.div 
        style={{ y: y2, opacity }}
        className="absolute top-40 right-20 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float-slow"
      ></motion.div>
      
      <div className="container relative mx-auto px-4 pt-32 pb-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Badge with Glass Effect */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 rounded-full glass border border-white/20 px-6 py-3 shadow-card"
            >
              <span className="text-2xl">🚀</span>
              <span className="text-sm font-medium text-white">Complete IT Solution Provider Since 2025</span>
            </motion.div>

            {/* Main Heading with Gradient Text */}
            <div className="space-y-4">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white"
              >
                Transform Your{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-cyan-200 bg-clip-text text-transparent animate-pulse">
                  Ideas
                </span>{" "}
                Into{" "}
                <span className="bg-gradient-to-r from-pink-300 via-purple-300 to-pink-200 bg-clip-text text-transparent animate-pulse">
                  Digital Reality
                </span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg md:text-xl text-white/90 max-w-2xl"
              >
                Your trusted partner for comprehensive IT solutions. From mobile apps to enterprise software, 
                we bring innovation and excellence to every project with our expert team of developers.
              </motion.p>
            </div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-4"
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-white text-[#6366F1] hover:bg-white/90 shadow-float group border-0">
                  Explore Our Services
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="glass border-white/30 text-white hover:bg-white/20">
                  Get Free Consultation
                </Button>
              </motion.div>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-8 pt-4"
            >
              {["100% Client Satisfaction", "Secure & Scalable", "24/7 Support"].map((text, i) => (
                <div key={i} className="flex items-center gap-2 text-white/90">
                  <div className="h-5 w-5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                  <span className="text-sm font-medium">{text}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - 3D Floating Cards */}
          <div className="relative h-[600px] hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              whileHover={{ rotateY: 10, rotateX: 10 }}
              className="absolute top-0 right-20 w-64 animate-float"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="glass rounded-2xl p-6 shadow-float border border-white/20">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] p-3">
                    <Laptop className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70 font-medium">Web Development</p>
                    <p className="text-2xl font-bold text-white">+10 Projects</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.8 }}
              whileHover={{ rotateY: -10, rotateX: -10 }}
              className="absolute top-48 right-0 w-64 animate-float-slow"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="glass rounded-2xl p-6 shadow-float border border-white/20">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#6366F1] p-3">
                    <Smartphone className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70 font-medium">Mobile Apps</p>
                    <p className="text-2xl font-bold text-white">+4 Apps</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.1, duration: 0.8 }}
              whileHover={{ rotateY: 10, rotateX: -10 }}
              className="absolute bottom-32 right-32 w-64 animate-float"
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="glass rounded-2xl p-6 shadow-float border border-white/20">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-gradient-to-r from-[#EC4899] to-[#8B5CF6] p-3">
                    <Zap className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-white/70 font-medium">Fast Delivery</p>
                    <p className="text-2xl font-bold text-white">On Time</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
