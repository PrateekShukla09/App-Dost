import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";

const BlogPage = () => {
  const articles = [
    {
      title: "The Future of Web Development in 2025",
      excerpt: "Explore the latest trends and technologies shaping the future of web development...",
      date: "Jan 15, 2025",
      readTime: "5 min read",
      category: "Web Development",
      image: "💻"
    },
    {
      title: "Building Scalable Mobile Applications",
      excerpt: "Learn the best practices for creating mobile apps that can handle millions of users...",
      date: "Jan 12, 2025",
      readTime: "7 min read",
      category: "Mobile Development",
      image: "📱"
    },
    {
      title: "AI and Machine Learning in Modern Apps",
      excerpt: "Discover how AI is transforming the way we build and interact with applications...",
      date: "Jan 10, 2025",
      readTime: "6 min read",
      category: "AI/ML",
      image: "🤖"
    },
    {
      title: "Cloud Computing: A Comprehensive Guide",
      excerpt: "Everything you need to know about cloud infrastructure and deployment strategies...",
      date: "Jan 8, 2025",
      readTime: "8 min read",
      category: "Cloud",
      image: "☁️"
    },
    {
      title: "UI/UX Design Principles for 2025",
      excerpt: "Master the art of creating beautiful and intuitive user experiences...",
      date: "Jan 5, 2025",
      readTime: "5 min read",
      category: "Design",
      image: "🎨"
    },
    {
      title: "Cybersecurity Best Practices",
      excerpt: "Protect your applications and data with these essential security measures...",
      date: "Jan 3, 2025",
      readTime: "6 min read",
      category: "Security",
      image: "🔒"
    }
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
              Tech <span className="bg-gradient-to-r from-cyan-300 to-pink-300 bg-clip-text text-transparent">Insights</span>
            </h1>
            <p className="text-lg text-white/80">
              Stay updated with the latest trends, tutorials, and insights from our experts
            </p>
          </motion.div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card rounded-3xl overflow-hidden shadow-card hover:shadow-float transition-all duration-300 hover:-translate-y-2 border border-border/50"
              >
                <div className="h-48 bg-gradient-hero flex items-center justify-center text-8xl">
                  {article.image}
                </div>
                <div className="p-6 space-y-4">
                  <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                    {article.category}
                  </div>
                  <h3 className="text-xl font-bold line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {article.readTime}
                    </span>
                  </div>
                  <Button variant="ghost" className="w-full group">
                    Read Full Article
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;
