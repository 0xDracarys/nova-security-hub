import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, Tag, ArrowRight, Mail, Shield, Brain, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Layout from "@/components/Layout";

const categories = ["All", "Security", "AI", "Tutorials"] as const;
type Category = (typeof categories)[number];

const posts = [
  {
    id: 1,
    title: "How to Secure Your Docker n8n Instance",
    excerpt: "A step-by-step guide to hardening your self-hosted n8n deployments against common attack vectors.",
    category: "Security" as const,
    readTime: 8,
    date: "Feb 24, 2026",
    featured: true,
    icon: Shield,
  },
  {
    id: 2,
    title: "Top 5 Credential Leaks in 2026",
    excerpt: "An analysis of the most impactful credential exposure incidents this year and lessons learned.",
    category: "Security" as const,
    readTime: 6,
    date: "Feb 20, 2026",
    featured: true,
    icon: Shield,
  },
  {
    id: 3,
    title: "Using AI to Detect Hardcoded Secrets",
    excerpt: "How machine learning models can scan codebases and workflow files to identify exposed credentials.",
    category: "AI" as const,
    readTime: 10,
    date: "Feb 18, 2026",
    featured: true,
    icon: Brain,
  },
  {
    id: 4,
    title: "Building Secure Webhook Pipelines",
    excerpt: "Best practices for handling webhook payloads without leaking authentication tokens.",
    category: "Tutorials" as const,
    readTime: 12,
    date: "Feb 15, 2026",
    icon: BookOpen,
  },
  {
    id: 5,
    title: "Zero-Trust Architecture for Automation",
    excerpt: "Applying zero-trust principles to your workflow automation infrastructure.",
    category: "Security" as const,
    readTime: 7,
    date: "Feb 10, 2026",
    icon: Shield,
  },
  {
    id: 6,
    title: "Automating Secret Rotation with n8n",
    excerpt: "A tutorial on building workflows that automatically rotate API keys and credentials.",
    category: "Tutorials" as const,
    readTime: 15,
    date: "Feb 5, 2026",
    icon: BookOpen,
  },
];

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [email, setEmail] = useState("");

  const filtered = activeCategory === "All" ? posts : posts.filter((p) => p.category === activeCategory);
  const featured = filtered.filter((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured);

  return (
    <Layout>
      <section className="pt-28 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl sm:text-4xl font-bold mb-3">
              <span className="text-gradient">Security Insights</span>
            </h1>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Stay ahead of threats with expert analysis, tutorials, and security research.
            </p>
          </motion.div>

          {/* Category Filter */}
          <div className="flex justify-center gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all ${
                  activeCategory === cat
                    ? "bg-primary text-primary-foreground"
                    : "glass text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Featured Bento Grid */}
          {featured.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {featured.map((post, i) => (
                <motion.article
                  key={post.id}
                  className={`glass rounded-xl p-5 group cursor-pointer transition-shadow duration-300 hover:glow-pink ${
                    i === 0 ? "md:col-span-2" : ""
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <post.icon className="w-4 h-4 text-primary" />
                    <span className="text-xs font-mono text-primary">{post.category}</span>
                  </div>
                  <h2 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{post.title}</h2>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                      <span>{post.date}</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {post.readTime} min
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {/* Rest of Posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
            {rest.map((post, i) => (
              <motion.article
                key={post.id}
                className="glass rounded-xl p-5 group cursor-pointer transition-shadow duration-300 hover:glow-pink"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-3 h-3 text-primary" />
                  <span className="text-xs font-mono text-primary">{post.category}</span>
                </div>
                <h3 className="text-base font-bold mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{post.excerpt}</p>
                <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono">
                  <span>{post.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime} min
                  </span>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Newsletter */}
          <motion.div
            className="glass rounded-xl p-8 text-center max-w-lg mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Mail className="w-6 h-6 text-primary mx-auto mb-3" />
            <h3 className="text-lg font-bold mb-2">Subscribe to Security Alerts</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Get notified about new vulnerabilities and security best practices.
            </p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="font-mono text-sm"
              />
              <Button className="font-mono text-sm shrink-0">Subscribe</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Blog;
