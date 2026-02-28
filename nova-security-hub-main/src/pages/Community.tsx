import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Upload, Trophy, User, Search, CheckCircle, FileJson } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";

const templates = [
  { id: 1, name: "YouTube → OpenAI Summarizer", author: "securitydev", nodes: 4, scanned: true, downloads: 234 },
  { id: 2, name: "Slack Alert Pipeline", author: "n8nmaster", nodes: 6, scanned: true, downloads: 189 },
  { id: 3, name: "GitHub Issue Triage Bot", author: "automate_all", nodes: 5, scanned: true, downloads: 156 },
  { id: 4, name: "Email → CRM Sync", author: "crm_wizard", nodes: 3, scanned: true, downloads: 143 },
  { id: 5, name: "Multi-Cloud Backup Workflow", author: "cloudops", nodes: 8, scanned: true, downloads: 312 },
  { id: 6, name: "Invoice Parser with AI", author: "fintech_dev", nodes: 5, scanned: true, downloads: 98 },
];

const leaderboard = [
  { rank: 1, name: "securitydev", workflows: 47, badge: "Gold" },
  { rank: 2, name: "n8nmaster", workflows: 38, badge: "Gold" },
  { rank: 3, name: "automate_all", workflows: 31, badge: "Silver" },
  { rank: 4, name: "cloudops", workflows: 28, badge: "Silver" },
  { rank: 5, name: "crm_wizard", workflows: 22, badge: "Bronze" },
];

const Community = () => {
  const [search, setSearch] = useState("");

  const filtered = templates.filter((t) => t.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <Layout>
      <section className="pt-28 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          <motion.div className="text-center mb-12" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl sm:text-4xl font-bold mb-3">
              <span className="text-gradient">Public Audit Lab</span>
            </h1>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Browse, share, and verify sanitized workflow templates from the community.
            </p>
          </motion.div>

          {/* Search + Upload */}
          <div className="flex flex-col sm:flex-row gap-3 mb-10 max-w-lg mx-auto">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search templates..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 font-mono text-sm"
              />
            </div>
            <Button className="font-mono text-sm gap-2">
              <Upload className="w-4 h-4" />
              Upload Template
            </Button>
          </div>

          {/* Template Gallery */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
            {filtered.map((template, i) => (
              <motion.div
                key={template.id}
                className="glass rounded-xl p-5 group cursor-pointer transition-shadow duration-300 hover:glow-pink"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="flex items-center justify-between mb-3">
                  <FileJson className="w-5 h-5 text-primary" />
                  {template.scanned && (
                    <Badge variant="outline" className="text-success border-success/30 bg-success/10 text-[10px] font-mono gap-1">
                      <CheckCircle className="w-3 h-3" />
                      Verified Secure
                    </Badge>
                  )}
                </div>
                <h3 className="text-sm font-bold mb-1 group-hover:text-primary transition-colors">{template.name}</h3>
                <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono mb-3">
                  <User className="w-3 h-3" />
                  {template.author}
                </div>
                <div className="flex items-center justify-between text-xs text-muted-foreground font-mono">
                  <span>{template.nodes} nodes</span>
                  <span>{template.downloads} downloads</span>
                </div>

                {/* Scan animation bar */}
                <div className="mt-3 h-1 rounded-full bg-secondary/50 overflow-hidden">
                  <motion.div
                    className="h-full bg-success rounded-full"
                    initial={{ width: "0%" }}
                    whileInView={{ width: "100%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: i * 0.1 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>

          {/* Leaderboard */}
          <div id="leaderboard">
            <motion.div className="text-center mb-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl font-bold mb-2">
                <span className="text-gradient">Top Contributors</span>
              </h2>
              <p className="text-muted-foreground text-sm">Securing the most workflows for the community.</p>
            </motion.div>

            <div className="max-w-lg mx-auto space-y-3">
              {leaderboard.map((entry, i) => (
                <motion.div
                  key={entry.rank}
                  className="glass rounded-xl px-5 py-4 flex items-center justify-between"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-mono font-bold text-sm ${
                      entry.rank === 1 ? "bg-chart-4/20 text-chart-4" :
                      entry.rank === 2 ? "bg-muted text-muted-foreground" :
                      entry.rank === 3 ? "bg-chart-4/10 text-chart-4/70" :
                      "bg-secondary text-muted-foreground"
                    }`}>
                      {entry.rank <= 3 ? <Trophy className="w-4 h-4" /> : entry.rank}
                    </div>
                    <div>
                      <span className="text-sm font-mono font-semibold">{entry.name}</span>
                      <span className="block text-xs text-muted-foreground font-mono">{entry.workflows} workflows secured</span>
                    </div>
                  </div>
                  <Badge variant="outline" className="text-[10px] font-mono">{entry.badge}</Badge>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Community;
