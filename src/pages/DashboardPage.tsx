import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Wallet, ArrowUpRight } from "lucide-react";
import { SubscriptionCard } from "@/components/SubscriptionCard";
import { MOCK_SUBSCRIPTIONS } from "@/lib/mockData";
export function DashboardPage() {
  const totalAnnualSavings = useMemo(() => {
    return MOCK_SUBSCRIPTIONS.reduce((sum, sub) => sum + sub.monthlyPrice * 12, 0);
  }, []);
  return (
    <div className="space-y-12">
      {/* Savings Counter Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-slate-950 text-white p-8 md:p-12 shadow-2xl"
      >
        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase tracking-widest text-xs">
              <TrendingUp className="w-4 h-4" /> The Deal Room
            </div>
            <h2 className="text-muted-foreground text-lg font-medium italic">
              Potential Annual Savings identified:
            </h2>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl md:text-8xl font-black text-emerald-500 tracking-tighter">
                ${totalAnnualSavings.toLocaleString()}
              </span>
            </div>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 rounded-lg bg-emerald-500/20">
                <Wallet className="w-6 h-6 text-emerald-500" />
              </div>
              <ArrowUpRight className="w-5 h-5 text-white/40" />
            </div>
            <h4 className="font-bold text-xl mb-1">{MOCK_SUBSCRIPTIONS.length} Services</h4>
            <p className="text-sm text-white/60">Identify unnecessary recurring payments and trigger the Kill Switch.</p>
          </div>
        </div>
        {/* Glow decoration */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/20 blur-[100px] -mr-32 -mt-32" />
      </motion.section>
      {/* Subscription Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold tracking-tight">Identified Subscriptions</h3>
          <span className="px-3 py-1 bg-muted rounded-full text-xs font-bold uppercase">
            Real-time Scan Results
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_SUBSCRIPTIONS.map((sub, idx) => (
            <motion.div
              key={sub.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
            >
              <SubscriptionCard subscription={sub} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}