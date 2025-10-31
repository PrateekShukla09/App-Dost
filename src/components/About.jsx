import { Button } from "@/components/ui/button";
import { CheckCircle2, Sparkles, Cpu, Heart } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import React, { useRef } from "react";

const About = () => {
  const ref = React.useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const features = [
    {
      icon: Heart,
      title: "User-Centric Design",
      description: "Intuitive UI/UX that guarantees user satisfaction and engagement",
      color: "from-pink-500 to-rose-500"
    },
    {
      icon: Cpu,
      title: "Cutting-Edge Technology",
      description: "Latest frameworks and tools for scalable, robust solutions",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Sparkles,
      title: "Client-Focused Approach",
      description: "Your success is our priority, every step of the way",
      color: "from-amber-500 to-orange-500"
    }
  ];

  const statsCards = [
    { emoji: "✅", title: "100%", subtitle: "Client Satisfaction" },
    { emoji: "🏆", title: "15+", subtitle: "Projects Delivered" },
    { emoji: "💼", title: "24/7", subtitle: "Support Available" },
    { emoji: "⚡", title: "Fast", subtitle: "Turnaround Time" }
  ];

  return (
    <section id="about" className="py-24 bg-muted/30 relative overflow-hidden" ref={ref}>
      {/* Parallax Background Elements */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#6366F1] to-[#EC4899] rounded-full mix-blend-multiply filter blur-3xl opacity-10"
      ></motion.div>
      
      <div className="container mx-auto pl-4 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-sm font-semibold bg-gradient-to-r from-[#6366F1] to-[#EC4899] bg-clip-text text-transparent tracking-wider uppercase"
              >
                ABOUT APPDOST
              </motion.p>
              <h2 
                className="text-4xl md:text-5xl font-bold leading-tight"
                data-aos="fade-up"
              >
                Your Trusted Partner for{" "}
                <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">
                  Complete Digital Transformation
                </span>
              </h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-muted-foreground"
              >
                AppDost is your partner for complete digital transformation. Founded in 2025, 
                we are a full-service IT solutions provider specializing in turning innovative 
                ideas into powerful, market-ready products. Our expertise spans the entire 
                development lifecycle, from intuitive UI/UX design to robust software development.
              </motion.p>
            </div>

            {/* Features List with Hover Effects */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 10, transition: { duration: 0.2 } }}
                  className="flex gap-4 items-start cursor-pointer"
                >
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.5 }}
                    className={`bg-gradient-to-r ${feature.color} p-3 rounded-xl shadow-lg mt-1`}
                  >
                    <feature.icon className="h-6 w-6 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="bg-gradient-to-r from-[#6366F1] to-[#EC4899] hover:opacity-90 text-white shadow-card group border-0">
                Discover Our Services
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - Stats Grid with 3D Effects */}
          <div className="grid grid-cols-2 gap-6">
            {statsCards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{
                  y: -10,
                  rotateX: 10,
                  rotateY: 10,
                  transition: { duration: 0.3 }
                }}
                style={{ transformStyle: "preserve-3d" }}
                className="glass rounded-2xl p-8 shadow-card hover:shadow-float transition-all duration-300 border border-white/20"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                  className="text-5xl mb-4"
                >
                  {card.emoji}
                </motion.div>
                <h3 className="text-3xl font-bold bg-gradient-to-r from-[#6366F1] to-[#EC4899] bg-clip-text text-transparent mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground font-medium">
                  {card.subtitle}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
