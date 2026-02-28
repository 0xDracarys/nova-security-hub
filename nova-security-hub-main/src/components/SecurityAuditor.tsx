import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, ShieldCheck, Lock, Unlock } from "lucide-react";

const RollingCounter = ({ target }: { target: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const steps = 60;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(timer);
            } else {
              setCount(Math.floor(current));
            }
          }, duration / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
};

const SecurityAuditor = () => {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      {/* Radar background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="relative w-[600px] h-[600px]">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="absolute inset-0 rounded-full border border-primary/5"
              style={{
                transform: `scale(${0.3 + i * 0.25})`,
              }}
            />
          ))}
          <div
            className="absolute inset-0 animate-radar-spin"
            style={{
              background: "conic-gradient(from 0deg, transparent 0deg, hsl(347, 80%, 60%, 0.06) 40deg, transparent 80deg)",
            }}
          />
        </div>
      </div>

      <div className="relative max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-3">
            <span className="text-gradient">Security Auditor</span>
          </h2>
          <p className="text-muted-foreground text-sm max-w-md mx-auto">
            Instantly detect and remediate credential vulnerabilities across your workflows.
          </p>
        </motion.div>

        {/* Before / After */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* Before - Vulnerable */}
          <motion.div
            className="rounded-xl p-5 border border-destructive/30"
            style={{ background: "hsl(0, 72%, 50%, 0.05)" }}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="w-4 h-4 text-destructive" />
              <span className="text-xs font-mono text-destructive uppercase tracking-wider">
                Vulnerable
              </span>
            </div>
            <div className="rounded-lg bg-secondary/30 p-4 font-mono text-xs leading-relaxed">
              <div className="text-muted-foreground">
                <span className="text-foreground">const</span> config = {"{"}
              </div>
              <div className="pl-4 text-muted-foreground">
                api_key: <span className="text-destructive">"sk-hardcoded-key-12345"</span>
              </div>
              <div className="pl-4 text-muted-foreground">
                password: <span className="text-destructive">"admin123!"</span>
              </div>
              <div className="text-muted-foreground">{"}"}</div>
              <div className="mt-3 flex items-center gap-2 text-destructive">
                <Unlock className="w-3 h-3" />
                <span>2 hardcoded secrets detected</span>
              </div>
            </div>
          </motion.div>

          {/* After - Secured */}
          <motion.div
            className="rounded-xl p-5 border"
            style={{
              borderColor: "hsl(160, 60%, 45%, 0.3)",
              background: "hsl(160, 60%, 45%, 0.05)",
            }}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <ShieldCheck className="w-4 h-4 text-success" />
              <span className="text-xs font-mono text-success uppercase tracking-wider">
                Secured
              </span>
            </div>
            <div className="rounded-lg bg-secondary/30 p-4 font-mono text-xs leading-relaxed">
              <div className="text-muted-foreground">
                <span className="text-foreground">const</span> config = {"{"}
              </div>
              <div className="pl-4 text-muted-foreground">
                api_key: <span className="text-success">vault.get("API_KEY")</span>
              </div>
              <div className="pl-4 text-muted-foreground">
                password: <span className="text-success">vault.get("DB_PASS")</span>
              </div>
              <div className="text-muted-foreground">{"}"}</div>
              <div className="mt-3 flex items-center gap-2 text-success">
                <Lock className="w-3 h-3" />
                <span>All secrets encrypted & vaulted</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Counter */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <div className="inline-flex flex-col items-center glass rounded-xl px-8 py-6">
            <span className="text-4xl sm:text-5xl font-bold text-gradient font-mono">
              <RollingCounter target={100} />M+
            </span>
            <span className="text-sm text-muted-foreground mt-2 font-mono">
              Docker Instances Protected
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SecurityAuditor;
