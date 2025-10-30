import { Laptop, Smartphone, Target, Rocket } from "lucide-react";

const Stats = () => {
  const stats = [
    {
      icon: Laptop,
      number: "10+",
      label: "WEB PROJECTS",
      color: "text-blue-500"
    },
    {
      icon: Smartphone,
      number: "4+",
      label: "ANDROID APPS",
      color: "text-indigo-500"
    },
    {
      icon: Target,
      number: "1",
      label: "CRM PROJECT",
      color: "text-pink-500"
    },
    {
      icon: Rocket,
      number: "2025",
      label: "FOUNDED YEAR",
      color: "text-purple-500"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center space-y-4 animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className={`${stat.color}`}>
                <stat.icon className="h-16 w-16" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </p>
                <p className="text-sm font-semibold text-muted-foreground tracking-wider">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
