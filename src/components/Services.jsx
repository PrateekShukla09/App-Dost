import { Smartphone, Globe, Palette, Database, Cloud, Shield } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Smartphone,
      title: "Android App Development",
      description: "Custom Android applications built with the latest technologies to bring your ideas to life.",
      features: ["Native & Hybrid Apps", "Play Store Deployment", "Maintenance & Support"],
      gradient: "bg-gradient-card"
    },
    {
      icon: Globe,
      title: "Web Development",
      description: "Responsive and scalable web applications tailored to your business needs.",
      features: ["Responsive Design", "E-commerce Solutions", "Progressive Web Apps"],
      gradient: "bg-gradient-accent"
    },
    {
      icon: Palette,
      title: "UI/UX Development",
      description: "Beautiful, intuitive user interfaces that enhance user experience and engagement.",
      features: ["User Research", "Wireframing", "Brand Identity"],
      gradient: "bg-gradient-pink"
    },
    {
      icon: Database,
      title: "CRM Software",
      description: "Comprehensive CRM solutions to manage customer relationships and boost productivity.",
      features: ["Custom Development", "Integration Services", "Training & Support"],
      gradient: "bg-gradient-card"
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Scalable cloud infrastructure and migration services for modern businesses.",
      features: ["AWS, Azure, GCP", "Migration Services", "Performance Tuning"],
      gradient: "bg-gradient-accent"
    },
    {
      icon: Shield,
      title: "Cybersecurity",
      description: "Protect your business with robust security solutions and best practices.",
      features: ["Security Audits", "Penetration Testing", "Compliance"],
      gradient: "bg-gradient-pink"
    }
  ];

  return (
    <section id="services" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our <span className="bg-gradient-card bg-clip-text text-transparent">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive IT solutions designed to help your business grow
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="group bg-card rounded-3xl p-8 shadow-card hover:shadow-float transition-all duration-300 hover:-translate-y-2 border border-border/50 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`inline-flex rounded-2xl ${service.gradient} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="h-8 w-8 text-white" strokeWidth={1.5} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm">
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500"></div>
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
