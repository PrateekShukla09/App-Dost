import { Smartphone, Globe, Palette, Database, Cloud, Shield } from "lucide-react";
import { motion, useInView } from "framer-motion";
import React, { useRef } from "react";

const ServiceCard = ({ service, index }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ 
        y: -10,
        rotateX: 5,
        rotateY: 5,
        transition: { duration: 0.3 }
      }}
      style={{ transformStyle: "preserve-3d" }}
      className="group glass rounded-3xl p-8 shadow-card hover:shadow-float transition-all duration-300 border border-white/20 cursor-pointer"
    >
      {/* Icon with Gradient */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className={`inline-flex rounded-2xl ${service.gradient} bg-gradient-to-br from-[#6366F1] to-[#EC4899] p-4 mb-6 shadow-lg`}
      >
        <service.icon className="h-8 w-8 text-white" strokeWidth={1.5} />
      </motion.div>

      {/* Content */}
      <h3 className="text-xl font-bold mb-3 group-hover:bg-gradient-to-r group-hover:from-[#6366F1] group-hover:to-[#EC4899] group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
        {service.title}
      </h3>
      <p className="text-muted-foreground mb-6">
        {service.description}
      </p>

      {/* Features */}
      <ul className="space-y-2">
        {service.features.map((feature, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: index * 0.1 + idx * 0.1 }}
            className="flex items-center gap-2 text-sm"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-[#06B6D4] to-[#6366F1]"></div>
            <span className="text-muted-foreground">{feature}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

const Services = () => {
  const services = [
    {
      icon: Smartphone,
      title: "Android App Development",
      description: "Custom Android applications built with the latest technologies to bring your ideas to life.",
      features: ["Native & Hybrid Apps", "Play Store Deployment", "Maintenance & Support"],
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Responsive and scalable web applications tailored to your business needs.",
      features: ["Responsive Design", "E-commerce Solutions", "Progressive Web Apps"],
    },
    {
      icon: Palette,
      title: "UI/UX Development",
      description: "Beautiful, intuitive user interfaces that enhance user experience and engagement.",
      features: ["User Research", "Wireframing", "Brand Identity"],
    },
    {
      icon: Database,
      title: "CRM Software",
      description: "Comprehensive CRM solutions to manage customer relationships and boost productivity.",
      features: ["Custom Development", "Integration Services", "Training & Support"],
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services for modern businesses.",
      features: ["AWS, Azure, GCP", "Migration Services", "Performance Tuning"],
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "Protect your business with robust security solutions and best practices.",
      features: ["Security Audits", "Penetration Testing", "Compliance"],
    }
  ];

  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      {/* Background Gradient Orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#6366F1] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#EC4899] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-float-slow"></div>
      
      <div className="container mx-auto pl-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16 space-y-4"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold"
          >
            Our <span className="bg-gradient-to-r from-[#6366F1] via-[#8B5CF6] to-[#EC4899] bg-clip-text text-transparent">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto"
          >
            Comprehensive IT solutions designed to help your business grow
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
