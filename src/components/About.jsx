import { Button } from "@/components/ui/button";
import { CheckCircle2, Sparkles, Cpu, Heart } from "lucide-react";
import { ArrowRight } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Heart,
      title: "User-Centric Design",
      description: "Intuitive UI/UX that guarantees user satisfaction and engagement",
      color: "text-pink-500"
    },
    {
      icon: Cpu,
      title: "Cutting-Edge Technology",
      description: "Latest frameworks and tools for scalable, robust solutions",
      color: "text-blue-500"
    },
    {
      icon: Sparkles,
      title: "Client-Focused Approach",
      description: "Your success is our priority, every step of the way",
      color: "text-amber-500"
    }
  ];

  const statsCards = [
    { emoji: "✅", title: "100%", subtitle: "Client Satisfaction" },
    { emoji: "🏆", title: "15+", subtitle: "Projects Delivered" },
    { emoji: "💼", title: "24/7", subtitle: "Support Available" },
    { emoji: "⚡", title: "Fast", subtitle: "Turnaround Time" }
  ];

  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-primary tracking-wider uppercase">
                ABOUT APPDOST
              </p>
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Your Trusted Partner for{" "}
                <span className="bg-gradient-card bg-clip-text text-transparent">
                  Complete Digital Transformation
                </span>
              </h2>
              <p className="text-lg text-muted-foreground">
                AppDost is your partner for complete digital transformation. Founded in 2025, 
                we are a full-service IT solutions provider specializing in turning innovative 
                ideas into powerful, market-ready products. Our expertise spans the entire 
                development lifecycle, from intuitive UI/UX design to robust software development.
              </p>
            </div>

            {/* Features List */}
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="flex gap-4 items-start animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`${feature.color} mt-1`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-card group">
              Discover Our Services
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Right Content - Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {statsCards.map((card, index) => (
              <div 
                key={index}
                className="bg-card rounded-2xl p-8 shadow-card hover:shadow-float transition-all duration-300 hover:-translate-y-2 animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-5xl mb-4">{card.emoji}</div>
                <h3 className="text-3xl font-bold bg-gradient-card bg-clip-text text-transparent mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground font-medium">
                  {card.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
