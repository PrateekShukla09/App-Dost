import { Button } from "@/components/ui/button";
import { Github } from "lucide-react";

const Innovation = () => {
  const projects = [
    {
      title: "DeepFake Detection",
      subtitle: "AI/ML Summer Internship Project",
      description: "Advanced deep learning model for detecting manipulated media using computer vision and neural networks. Summer internship research project.",
      tags: ["AI/ML", "Python"],
      gradient: "from-purple-600 via-blue-600 to-indigo-600",
      icon: "🤖"
    },
    {
      title: "ModBot",
      subtitle: "Intelligent Automation Bot",
      description: "Smart automation bot built with Python for task scheduling, data processing, and intelligent workflow automation.",
      tags: ["Python", "Automation"],
      gradient: "from-teal-500 via-emerald-500 to-green-500",
      icon: "🔧"
    },
    {
      title: "EduTools",
      subtitle: "Educational Web Platform",
      description: "Collection of educational tools and utilities for students and teachers. Interactive learning resources and study aids.",
      tags: ["HTML/CSS/JS", "Education"],
      gradient: "from-pink-500 via-rose-500 to-pink-600",
      icon: "📚"
    },
    {
      title: "DialogFlow Chatbot",
      subtitle: "Conversational AI Assistant",
      description: "Intelligent chatbot using Google's DialogFlow ES for natural language processing and automated customer support.",
      tags: ["DialogFlow", "NLP"],
      gradient: "from-cyan-500 via-blue-500 to-cyan-600",
      icon: "💬"
    }
  ];

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            <span className="bg-gradient-accent bg-clip-text text-transparent">Open Source</span> & Innovation Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our contributions to AI, automation, and educational technology
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-float transition-all duration-300 hover:-translate-y-2 border border-border/50 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Gradient Header */}
              <div className={`h-32 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="relative text-6xl">{project.icon}</div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-lg font-bold mb-1 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-muted-foreground font-medium">
                    {project.subtitle}
                  </p>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, idx) => (
                    <span 
                      key={idx}
                      className="px-2 py-1 rounded-lg bg-muted text-muted-foreground text-xs font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* GitHub Button */}
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                >
                  <Github className="h-4 w-4 mr-2" />
                  View on GitHub →
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Innovation;
