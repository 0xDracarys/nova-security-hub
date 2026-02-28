import { motion } from "framer-motion";
import { Chrome, Shield, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const BorderBeamButton = () => {
  return (
    <div className="relative group">
      <div className="absolute -inset-px rounded-lg overflow-hidden">
        <div
          className="absolute w-20 h-20 animate-border-beam"
          style={{
            background: "hsl(347, 80%, 60%)",
            filter: "blur(12px)",
            offsetPath: "rect(0 100% 100% 0 round 8px)",
            offsetDistance: "0%",
          }}
        />
        <div className="absolute inset-0 rounded-lg border border-primary/20" />
      </div>

      <button className="relative flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-mono font-medium hover:opacity-90 transition-opacity">
        <Chrome className="w-4 h-4" />
        Download for Chrome
      </button>
    </div>
  );
};

const StickyNav = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 glass-strong"
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          <span className="font-mono font-bold text-sm text-foreground">NodeGuard</span>
        </Link>

        <div className="hidden sm:flex items-center gap-6 text-xs text-muted-foreground font-mono">
          {isHome ? (
            <>
              <a href="#features" className="hover:text-foreground transition-colors">Features</a>
              <a href="#security" className="hover:text-foreground transition-colors">Security</a>
            </>
          ) : (
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
          )}
          <Link to="/blog" className="hover:text-foreground transition-colors">Blog</Link>
          <Link to="/community" className="hover:text-foreground transition-colors">Community</Link>
          <Link to="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/signin" className="hidden sm:flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">
            <User className="w-3.5 h-3.5" />
            Sign in
          </Link>
          <BorderBeamButton />
        </div>
      </div>
    </motion.nav>
  );
};

export default StickyNav;
