import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Zap } from "lucide-react";

interface WorkflowNode {
  id: string;
  label: string;
  x: number;
  y: number;
  color: string;
}

const TRIGGER_TEXT = "Connect YouTube to OpenAI";

const CommandBar = () => {
  const [value, setValue] = useState("");
  const [showNodes, setShowNodes] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (value.toLowerCase().includes("connect") && value.toLowerCase().includes("openai")) {
      setShowNodes(true);
    } else {
      setShowNodes(false);
    }
  }, [value]);

  const nodes: WorkflowNode[] = [
    { id: "trigger", label: "Trigger", x: 0, y: 0, color: "hsl(347, 80%, 60%)" },
    { id: "youtube", label: "YouTube", x: 180, y: -30, color: "hsl(0, 70%, 55%)" },
    { id: "transform", label: "Transform", x: 360, y: 10, color: "hsl(40, 80%, 55%)" },
    { id: "openai", label: "OpenAI", x: 540, y: -20, color: "hsl(160, 60%, 45%)" },
  ];

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <motion.div
        className={`glass-strong rounded-xl overflow-hidden transition-shadow duration-500 ${
          isFocused ? "glow-pink-strong" : "glow-pink"
        }`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="flex items-center gap-3 px-5 py-4">
          <Search className="w-5 h-5 text-primary shrink-0" />
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            placeholder={TRIGGER_TEXT}
            className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground font-mono text-sm outline-none"
          />
          <Zap className="w-4 h-4 text-primary opacity-50" />
        </div>
      </motion.div>

      <AnimatePresence>
        {showNodes && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="mt-6 glass rounded-xl p-6 overflow-x-auto"
          >
            <div className="relative h-20 min-w-[600px]" style={{ margin: "0 auto" }}>
              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full" style={{ overflow: "visible" }}>
                {nodes.slice(0, -1).map((node, i) => {
                  const next = nodes[i + 1];
                  return (
                    <motion.line
                      key={`line-${i}`}
                      x1={node.x + 50}
                      y1={40 + node.y}
                      x2={next.x + 50}
                      y2={40 + next.y}
                      stroke="hsl(347, 80%, 60%)"
                      strokeWidth="1.5"
                      strokeOpacity="0.3"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                    />
                  );
                })}
              </svg>

              {/* Nodes */}
              {nodes.map((node, i) => (
                <motion.div
                  key={node.id}
                  className="absolute flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono"
                  style={{
                    left: node.x,
                    top: 28 + node.y,
                    background: `${node.color}20`,
                    border: `1px solid ${node.color}40`,
                    color: node.color,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.1 + i * 0.12, type: "spring" }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: node.color }}
                  />
                  {node.label}
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CommandBar;
