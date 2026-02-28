import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, Github, Mail, Fingerprint, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import Layout from "@/components/Layout";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [mode, setMode] = useState<"signin" | "create">("signin");

  return (
    <Layout>
      <section className="min-h-screen flex items-center justify-center px-4 pt-16">
        <motion.div
          className="glass-strong rounded-2xl p-8 w-full max-w-sm"
          initial={{ opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <h1 className="text-xl font-bold mb-1">
              {mode === "signin" ? "Welcome back" : "Create account"}
            </h1>
            <p className="text-xs text-muted-foreground font-mono">
              {mode === "signin" ? "Sign in to your vault" : "Start securing your workflows"}
            </p>
          </div>

          {/* OAuth Buttons */}
          <div className="space-y-2 mb-4">
            <Button variant="outline" className="w-full font-mono text-sm gap-2 relative overflow-hidden group">
              <div className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ boxShadow: "inset 0 0 20px hsl(347, 80%, 60%, 0.15)" }} />
              <Github className="w-4 h-4" />
              Continue with GitHub
            </Button>
            <Button variant="outline" className="w-full font-mono text-sm gap-2 relative overflow-hidden group">
              <div className="absolute inset-0 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ boxShadow: "inset 0 0 20px hsl(347, 80%, 60%, 0.15)" }} />
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
            </Button>
          </div>

          <div className="flex items-center gap-3 my-5">
            <Separator className="flex-1" />
            <span className="text-xs text-muted-foreground font-mono">or</span>
            <Separator className="flex-1" />
          </div>

          {/* Magic Link */}
          <div className="space-y-3">
            <Input
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="font-mono text-sm"
            />
            <Button className="w-full font-mono text-sm gap-2">
              <Mail className="w-4 h-4" />
              Send Magic Link
              <ArrowRight className="w-3 h-3" />
            </Button>
          </div>

          {/* Passkey hint */}
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground font-mono">
            <Fingerprint className="w-3.5 h-3.5" />
            <span>Passkey & biometric support coming soon</span>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={() => setMode(mode === "signin" ? "create" : "signin")}
              className="text-xs text-primary font-mono hover:underline"
            >
              {mode === "signin" ? "Don't have an account? Create one" : "Already have an account? Sign in"}
            </button>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
};

export default SignIn;
