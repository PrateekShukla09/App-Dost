import { Button } from "@/components/ui/button";
import { ArrowRight, Laptop, Smartphone, Zap } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-gradient-hero">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
      
      <div className="container relative mx-auto px-4 pt-32 pb-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in-up">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-white/90 backdrop-blur-sm px-6 py-3 shadow-card">
              <span className="text-2xl">🚀</span>
              <span className="text-sm font-medium text-foreground">Complete IT Solution Provider Since 2025</span>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white">
                Transform Your{" "}
                <span className="bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">
                  Ideas
                </span>{" "}
                Into{" "}
                <span className="bg-gradient-to-r from-pink-300 to-purple-300 bg-clip-text text-transparent">
                  Digital Reality
                </span>
              </h1>
              <p className="text-lg md:text-xl text-white/80 max-w-2xl">
                Your trusted partner for comprehensive IT solutions. From mobile apps to enterprise software, 
                we bring innovation and excellence to every project with our expert team of developers.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-float group">
                Explore Our Services
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/30 bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm">
                Get Free Consultation
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap gap-8 pt-4">
              <div className="flex items-center gap-2 text-white/90">
                <div className="h-5 w-5 rounded-full bg-emerald-400 flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-sm font-medium">100% Client Satisfaction</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <div className="h-5 w-5 rounded-full bg-emerald-400 flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-sm font-medium">Secure & Scalable</span>
              </div>
              <div className="flex items-center gap-2 text-white/90">
                <div className="h-5 w-5 rounded-full bg-emerald-400 flex items-center justify-center">
                  <span className="text-white text-xs">✓</span>
                </div>
                <span className="text-sm font-medium">24/7 Support</span>
              </div>
            </div>
          </div>

          {/* Right Content - Floating Cards */}
          <div className="relative h-[600px] hidden lg:block">
            {/* Web Development Card */}
            <div className="absolute top-0 right-20 w-64 animate-float">
              <div className="rounded-2xl bg-white p-6 shadow-float">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-gradient-card p-3">
                    <Laptop className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">Web Development</p>
                    <p className="text-2xl font-bold text-primary">+10 Projects</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Apps Card */}
            <div className="absolute top-48 right-0 w-64 animate-float-slow" style={{ animationDelay: "1s" }}>
              <div className="rounded-2xl bg-white p-6 shadow-float">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-gradient-accent p-3">
                    <Smartphone className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">Mobile Apps</p>
                    <p className="text-2xl font-bold text-primary">+4 Apps</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Fast Delivery Card */}
            <div className="absolute bottom-32 right-32 w-64 animate-float" style={{ animationDelay: "2s" }}>
              <div className="rounded-2xl bg-white p-6 shadow-float">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-gradient-pink p-3">
                    <Zap className="h-8 w-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground font-medium">Fast Delivery</p>
                    <p className="text-2xl font-bold text-primary">On Time</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
