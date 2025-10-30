import { Button } from "@/components/ui/button";
import { ExternalLink } from "lucide-react";

const Projects = () => {
  const featuredProjects = [
    {
      title: "BEU Mate - Bihar Engineering",
      description: "An AI-powered study companion for B.Tech students offering personalized learning, career guidance, and placement preparation.",
      category: "AI-Powered Educational Platform",
      tags: ["React Native", "Node.js", "AI/ML"],
      image: "🎓",
      buttons: [
        { label: "Play Store", variant: "default" as const },
        { label: "Website", variant: "secondary" as const }
      ],
      gradient: "from-blue-600 to-indigo-600"
    },
    {
      title: "Devskillquest",
      description: "An interactive learning platform designed for aspiring developers to master coding skills through hands-on projects and coding challenges.",
      category: "Educational Platform",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      image: "💻",
      buttons: [
        { label: "Website", variant: "secondary" as const }
      ],
      gradient: "from-purple-600 to-blue-600"
    },
    {
      title: "The Weddings Chapter",
      description: "A premium wedding planning platform connecting couples with top vendors, venues, and services. Features vendor management and booking.",
      category: "Wedding Planning Portal",
      tags: ["PHP", "Laravel", "MySQL"],
      image: "💒",
      buttons: [
        { label: "Website", variant: "secondary" as const }
      ],
      gradient: "from-rose-600 to-pink-600"
    }
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold">
            Our <span className="bg-gradient-card bg-clip-text text-transparent">Featured Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real solutions for real businesses - explore our successful projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <div 
              key={index}
              className="bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-float transition-all duration-300 hover:-translate-y-2 border border-border/50 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image/Icon */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center text-8xl`}>
                {project.image}
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  {project.category}
                </div>

                <h3 className="text-xl font-bold">
                  {project.title}
                </h3>

                <p className="text-muted-foreground text-sm">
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

                {/* Action Buttons */}
                <div className="flex gap-2 pt-2">
                  {project.buttons.map((button, idx) => (
                    <Button
                      key={idx}
                      variant={button.variant}
                      size="sm"
                      className="flex-1"
                    >
                      {button.label}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground shadow-card">
            View All Projects →
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
