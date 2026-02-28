import { motion } from "framer-motion";
import { Shield, Activity, Server, RefreshCw, Settings, LogOut, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import Layout from "@/components/Layout";

const instances = [
  { id: 1, name: "prod-n8n-us-east", url: "n8n.prod.acme.io", status: "healthy", nodes: 24, secrets: 12, lastAudit: "2 hours ago" },
  { id: 2, name: "staging-n8n-eu", url: "n8n.staging.acme.io", status: "healthy", nodes: 18, secrets: 8, lastAudit: "5 hours ago" },
  { id: 3, name: "dev-n8n-local", url: "localhost:5678", status: "warning", nodes: 31, secrets: 15, lastAudit: "1 day ago" },
  { id: 4, name: "prod-n8n-ap", url: "n8n.ap.acme.io", status: "critical", nodes: 12, secrets: 6, lastAudit: "3 days ago" },
];

const statusConfig = {
  healthy: { label: "Healthy", className: "bg-success/10 text-success border-success/30" },
  warning: { label: "Warning", className: "bg-chart-4/10 text-chart-4 border-chart-4/30" },
  critical: { label: "Critical", className: "bg-destructive/10 text-destructive border-destructive/30" },
};

const stats = [
  { label: "Total Instances", value: "4", icon: Server },
  { label: "Active Nodes", value: "85", icon: Activity },
  { label: "Secrets Vaulted", value: "41", icon: Shield },
  { label: "Last Scan", value: "2h ago", icon: RefreshCw },
];

const Dashboard = () => {
  return (
    <Layout showNodeField={false}>
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold mb-1">Vault Console</h1>
              <p className="text-sm text-muted-foreground font-mono">Monitor and manage all connected instances.</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" aria-label="Settings">
                <Settings className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="icon" aria-label="Sign out">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="glass rounded-xl p-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className="w-4 h-4 text-primary" />
                  <span className="text-xs text-muted-foreground font-mono">{stat.label}</span>
                </div>
                <span className="text-2xl font-bold font-mono">{stat.value}</span>
              </motion.div>
            ))}
          </div>

          {/* Instances Table */}
          <motion.div
            className="glass rounded-xl overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-border/50">
              <h2 className="text-sm font-bold font-mono">Connected Instances</h2>
              <Button variant="outline" size="sm" className="font-mono text-xs gap-1">
                <RefreshCw className="w-3 h-3" />
                Run Audit
              </Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="font-mono text-xs">Instance</TableHead>
                  <TableHead className="font-mono text-xs">Status</TableHead>
                  <TableHead className="font-mono text-xs hidden md:table-cell">Nodes</TableHead>
                  <TableHead className="font-mono text-xs hidden md:table-cell">Secrets</TableHead>
                  <TableHead className="font-mono text-xs hidden sm:table-cell">Last Audit</TableHead>
                  <TableHead className="font-mono text-xs w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {instances.map((inst) => {
                  const sc = statusConfig[inst.status as keyof typeof statusConfig];
                  return (
                    <TableRow key={inst.id} className="cursor-pointer group">
                      <TableCell>
                        <div>
                          <span className="text-sm font-mono font-semibold">{inst.name}</span>
                          <span className="block text-xs text-muted-foreground font-mono">{inst.url}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={`text-[10px] font-mono ${sc.className}`}>
                          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                            inst.status === "healthy" ? "bg-success" :
                            inst.status === "warning" ? "bg-chart-4" : "bg-destructive"
                          }`} />
                          {sc.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-mono text-sm hidden md:table-cell">{inst.nodes}</TableCell>
                      <TableCell className="font-mono text-sm hidden md:table-cell">{inst.secrets}</TableCell>
                      <TableCell className="font-mono text-xs text-muted-foreground hidden sm:table-cell">{inst.lastAudit}</TableCell>
                      <TableCell>
                        <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Dashboard;
