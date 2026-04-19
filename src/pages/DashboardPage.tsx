import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Wallet, ArrowUpRight, Search } from "lucide-react";
import { SubscriptionCard } from "@/components/SubscriptionCard";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Skeleton } from "@/components/ui/skeleton";
export function DashboardPage() {
  const subscriptions = useQuery(api.subscriptions.list);
  const totalAnnualSavings = useMemo(() => {
    if (!subscriptions) return 0;
    return subscriptions
      .filter(sub => sub.status !== "cancelled")
      .reduce((sum, sub) => sum + sub.monthlyPrice * 12, 0);
  }, [subscriptions]);
  if (subscriptions === undefined) {
    return (
      <div className="space-y-12">
        <Skeleton className="h-64 w-full rounded-3xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-80 w-full rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }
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
                ${totalAnnualSavings.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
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
            <h4 className="font-bold text-xl mb-1">{subscriptions.length} Services</h4>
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
        {subscriptions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4 border-2 border-dashed rounded-3xl">
            <Search className="w-12 h-12 text-muted-foreground/40" />
            <div>
              <p className="font-bold text-xl">No subscriptions found</p>
              <p className="text-muted-foreground">We couldn't find any recurring charges in your receipts.</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subscriptions.map((sub, idx) => (
              <motion.div
                key={sub._id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.05 }}
              >
                <SubscriptionCard subscription={sub} />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}