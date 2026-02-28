import { Shield, Github, Twitter, Mail } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import NodeField from "./NodeField";
import StickyNav from "./StickyNav";

const Footer = () => (
  <footer className="relative z-10 border-t border-border/50 py-12 px-4">
    <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-4 gap-8">
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Shield className="w-5 h-5 text-primary" />
          <span className="font-mono font-bold text-sm">NodeGuard</span>
        </div>
        <p className="text-xs text-muted-foreground font-mono leading-relaxed">
          The security layer for workflow automation.
        </p>
      </div>
      <div>
        <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-3">Product</h4>
        <div className="space-y-2">
          <Link to="/#features" className="block text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">Features</Link>
          <Link to="/#security" className="block text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">Security</Link>
          <Link to="/blog" className="block text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
        </div>
      </div>
      <div>
        <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-3">Community</h4>
        <div className="space-y-2">
          <Link to="/community" className="block text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">Audit Lab</Link>
          <Link to="/community#leaderboard" className="block text-xs font-mono text-muted-foreground hover:text-foreground transition-colors">Leaderboard</Link>
        </div>
      </div>
      <div>
        <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-muted-foreground mb-3">Connect</h4>
        <div className="flex gap-3">
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Github className="w-4 h-4" /></a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Twitter className="w-4 h-4" /></a>
          <a href="#" className="text-muted-foreground hover:text-foreground transition-colors"><Mail className="w-4 h-4" /></a>
        </div>
      </div>
    </div>
    <div className="max-w-5xl mx-auto mt-8 pt-6 border-t border-border/30 text-center">
      <p className="text-xs text-muted-foreground font-mono">© 2026 NodeGuard. All rights reserved.</p>
    </div>
  </footer>
);

interface LayoutProps {
  children: React.ReactNode;
  showNodeField?: boolean;
}

const Layout = ({ children, showNodeField = true }: LayoutProps) => {
  return (
    <div className="min-h-screen bg-background relative">
      {showNodeField && <NodeField />}
      <StickyNav />
      <div className="relative z-10">
        {children}
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
