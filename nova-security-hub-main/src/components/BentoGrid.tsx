import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Youtube, Brain, Calendar, Lock, CheckCircle, Eye, EyeOff } from "lucide-react";

const nodes = [
  { name: "YouTube", icon: Youtube, status: "active" as const },
  { name: "OpenAI", icon: Brain, status: "active" as const },
  { name: "Google Calendar", icon: Calendar, status: "warning" as const },
];

const BentoGrid = () => {
  const [isHovering, setIsHovering] = useState(false);
  const [showKey, setShowKey] = useState(false);

  return (
    <section className="relative py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            <span className="text-gradient">Credential Wizard</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Manage, audit, and secure all your node credentials from one place.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Active Nodes Card - spans 1 col */}
          <motion.div
            className="glass rounded-xl p-5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-4 h-4 text-primary" />
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Active Nodes</span>
            </div>
            <div className="space-y-3">
              {nodes.map((node) => (
                <div
                  key={node.name}
                  className="flex items-center justify-between px-3 py-2.5 rounded-lg bg-secondary/50"
                >
                  <div className="flex items-center gap-2.5">
                    <node.icon className="w-4 h-4 text-foreground" />
                    <span className="text-sm font-mono">{node.name}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        node.status === "active" ? "bg-success" : "bg-chart-4"
                      }`}
                    />
                    <span className="text-xs text-muted-foreground capitalize">{node.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Credentials Card - spans 2 cols */}
          <motion.div
            className="glass rounded-xl p-5 md:col-span-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-primary" />
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
                  Credentials Vault
                </span>
              </div>
              {isHovering && (
                <motion.div
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono"
                  style={{
                    background: "hsl(160, 60%, 45%, 0.15)",
                    color: "hsl(160, 60%, 45%)",
                    border: "1px solid hsl(160, 60%, 45%, 0.3)",
                  }}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <CheckCircle className="w-3 h-3" />
                  Security Audit: Passed
                </motion.div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1.5 block">
                  Service
                </label>
                <div className="px-3 py-2.5 rounded-lg bg-secondary/50 text-sm font-mono text-foreground">
                  OpenAI API
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground font-mono mb-1.5 block">
                  Secret API Key
                </label>
                <div
                  className={`relative px-3 py-2.5 rounded-lg bg-secondary/50 text-sm font-mono transition-shadow duration-500 ${
                    isHovering ? "glow-pink" : ""
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-foreground">
                      {showKey ? "sk-proj-a8f3...x9z2" : "••••••••••••••••"}
                    </span>
                    <button
                      onClick={() => setShowKey(!showKey)}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {isHovering && (
                    <motion.div
                      className="absolute -inset-px rounded-lg pointer-events-none"
                      style={{
                        border: "1px solid hsl(347, 80%, 60%, 0.4)",
                      }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="px-3 py-2.5 rounded-lg bg-secondary/50">
                  <span className="text-xs text-muted-foreground font-mono block mb-1">Encryption</span>
                  <span className="text-sm font-mono text-success">AES-256</span>
                </div>
                <div className="px-3 py-2.5 rounded-lg bg-secondary/50">
                  <span className="text-xs text-muted-foreground font-mono block mb-1">Last Rotated</span>
                  <span className="text-sm font-mono text-foreground">2 days ago</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;
