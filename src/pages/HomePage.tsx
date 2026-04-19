import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Receipt, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { useAuthActions } from "@convex-dev/auth/react";
import { useConvexAuth } from "convex/react";
export function HomePage() {
  const navigate = useNavigate();
  const { signIn } = useAuthActions();
  const { isAuthenticated, isLoading } = useConvexAuth();
  const handleStart = async () => {
    if (isLoading) return;
    if (!isAuthenticated) {
      try {
        await signIn("anonymous");
      } catch (error) {
        console.error("Auth failed:", error);
        return;
      }
    }
    navigate("/scan");
  };
  return (
    <div className="relative overflow-hidden">
      {/* Hero Content */}
      <div className="text-center max-w-3xl mx-auto space-y-8 py-12 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider mb-6">
            <Zap className="w-3 h-3 fill-current" /> Stop wasting money
          </span>
          <h1 className="text-display font-bold tracking-tight mb-6">
            The Kill Switch for <span className="text-gradient">Phantom</span> Subscriptions
          </h1>
          <p className="text-body max-w-2xl mx-auto text-xl mb-10">
            Arbi deep-scans your receipts to find unused, forgotten, and double-charged subscriptions. Cancel them with a single click.
          </p>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Button
            size="lg"
            className="w-full sm:w-auto h-16 px-8 text-lg font-bold rounded-2xl bg-primary hover:scale-105 transition-transform"
            onClick={handleStart}
            disabled={isLoading}
          >
            {isLoading ? "Starting up..." : "Connect and start scanning"} <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </motion.div>
        {/* Feature Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16"
        >
          <div className="flex flex-col items-center p-6 rounded-2xl bg-muted/50 border border-transparent hover:border-border transition-colors">
            <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center shadow-sm mb-4">
              <Receipt className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold mb-2">Deep Receipt Scan</h3>
            <p className="text-sm text-muted-foreground">Automated parsing of digital receipts from the last 12 months.</p>
          </div>
          <div className="flex flex-col items-center p-6 rounded-2xl bg-muted/50 border border-transparent hover:border-border transition-colors">
            <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center shadow-sm mb-4">
              <Zap className="w-6 h-6 text-emerald-500" />
            </div>
            <h3 className="font-bold mb-2">One-Click Kill</h3>
            <p className="text-sm text-muted-foreground">No phone calls. No waiting. We handle the cancellation emails for you.</p>
          </div>
          <div className="flex flex-col items-center p-6 rounded-2xl bg-muted/50 border border-transparent hover:border-border transition-colors">
            <div className="w-12 h-12 rounded-xl bg-background flex items-center justify-center shadow-sm mb-4">
              <ShieldCheck className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="font-bold mb-2">Bank-Grade Privacy</h3>
            <p className="text-sm text-muted-foreground">ReadOnly access. We never store your passwords or full email content.</p>
          </div>
        </motion.div>
      </div>
      {/* Decorative Background Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-primary/5 blur-[120px] rounded-full -z-10" />
    </div>
  );
}