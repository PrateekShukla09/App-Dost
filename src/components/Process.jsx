const Process = () => {
  const steps = [
    {
      number: "1",
      title: "Discovery & Planning",
      description: "We deep dive into your requirements, understand your business goals, analyze competitors, and create a comprehensive roadmap with clear milestones."
    },
    {
      number: "2",
      title: "Design & Prototype",
      description: "Our design team creates intuitive wireframes, stunning UI mockups, and interactive prototypes that bring your vision to life before development begins."
    },
    {
      number: "3",
      title: "Development & Testing",
      description: "Expert developers write clean, scalable code while our QA team performs rigorous testing to ensure flawless functionality across all devices and platforms."
    },
    {
      number: "4",
      title: "Deployment & Support",
      description: "We handle the complete deployment process and provide ongoing maintenance, updates, and 24/7 technical support to keep your solution running smoothly."
    }
  ];

  return (
    <section className="py-24 bg-gradient-hero relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
      
      <div className="container mx-auto pl-4 relative">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Our Development Process
          </h2>
          <div className="h-1 w-20 bg-white/50 mx-auto rounded-full"></div>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            A proven methodology that ensures quality, efficiency, and client satisfaction
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-6">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="flex gap-6 items-start animate-fade-in-up"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Number Circle */}
              <div className="flex-shrink-0">
                <div className="h-16 w-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-400 flex items-center justify-center text-white text-2xl font-bold shadow-float">
                  {step.number}
                </div>
              </div>

              {/* Content Card */}
              <div className="flex-1 bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-card hover:shadow-float transition-all duration-300 hover:-translate-y-1">
                <h3 className="text-2xl font-bold mb-3 text-foreground">
                  {step.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
