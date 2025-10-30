import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Heart, Users, Zap, Trophy, Target, Lightbulb } from "lucide-react";

const CareersPage = () => {
  const benefits = [
    { icon: Heart, title: "Work-Life Balance", description: "Flexible hours and remote work options" },
    { icon: Users, title: "Great Team", description: "Collaborate with talented professionals" },
    { icon: Zap, title: "Fast Growth", description: "Rapid career advancement opportunities" },
    { icon: Trophy, title: "Competitive Pay", description: "Industry-leading compensation packages" },
    { icon: Target, title: "Challenging Projects", description: "Work on cutting-edge technologies" },
    { icon: Lightbulb, title: "Learning Culture", description: "Continuous skill development" }
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      <WhatsAppButton />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjA1IiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto space-y-6"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white">
              Join Our <span className="bg-gradient-to-r from-cyan-300 to-pink-300 bg-clip-text text-transparent">Team</span>
            </h1>
            <p className="text-lg text-white/80">
              Be part of something amazing. Build your career with us.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Work With <span className="bg-gradient-primary bg-clip-text text-transparent">Us</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Join a team that values innovation, growth, and excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-3xl p-8 shadow-card hover:shadow-float transition-all duration-300 hover:-translate-y-2 border border-border/50"
              >
                <div className="inline-flex rounded-2xl bg-gradient-primary p-4 mb-6">
                  <benefit.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Submit Resume */}
      <section id="apply" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                Submit Your <span className="bg-gradient-primary bg-clip-text text-transparent">Resume</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Take the first step towards an exciting career
              </p>
            </div>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass rounded-3xl p-8 space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <Input placeholder="John Doe" className="bg-background/50" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input type="email" placeholder="john@example.com" className="bg-background/50" />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <Input placeholder="+1 234 567 890" className="bg-background/50" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Position</label>
                  <Input placeholder="Full Stack Developer" className="bg-background/50" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Cover Letter</label>
                <Textarea
                  placeholder="Tell us why you'd be a great fit..."
                  className="min-h-32 bg-background/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Resume Upload</label>
                <Input type="file" accept=".pdf,.doc,.docx" className="bg-background/50" />
              </div>

              <Button className="w-full bg-gradient-primary hover:opacity-90 shadow-card border-0">
                Submit Application
              </Button>
            </motion.form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default CareersPage;
