import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, Wallet, ArrowUpRight, Search, BarChart3, PieChart as PieChartIcon } from "lucide-react";
import { SubscriptionCard } from "@/components/SubscriptionCard";
import { useQuery } from "convex/react";
import { api } from "@convex/_generated/api";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie
} from "recharts";
export function DashboardPage() {
  const subscriptions = useQuery(api.subscriptions.list);
  const stats = useMemo(() => {
    if (!subscriptions) return { annual: 0, monthly: 0, chartData: [] };
    const active = subscriptions.filter(sub => sub.status !== "cancelled");
    const annual = active.reduce((sum, sub) => sum + sub.monthlyPrice * 12, 0);
    const monthly = active.reduce((sum, sub) => sum + sub.monthlyPrice, 0);
    const categories = active.reduce((acc, sub) => {
      acc[sub.category] = (acc[sub.category] || 0) + sub.monthlyPrice * 12;
      return acc;
    }, {} as Record<string, number>);
    const chartData = Object.entries(categories).map(([name, value]) => ({
      name,
      value
    })).sort((a, b) => b.value - a.value);
    return { annual, monthly, chartData };
  }, [subscriptions]);
  const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];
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
    <div className="max-w-7xl mx-auto space-y-12">
      {/* Savings Counter Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-slate-950 text-white p-8 md:p-12 shadow-2xl"
      >
        <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-emerald-400 font-bold uppercase tracking-widest text-xs">
              <TrendingUp className="w-4 h-4" /> The Deal Room
            </div>
            <div>
              <h2 className="text-white/60 text-lg font-medium mb-2">Total Potential Annual Savings:</h2>
              <div className="flex items-baseline gap-2">
                <span className="text-6xl md:text-8xl font-black text-emerald-500 tracking-tighter">
                  ${stats.annual.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
              </div>
            </div>
            <div className="flex gap-8 border-t border-white/10 pt-6">
              <div>
                <p className="text-white/40 text-xs uppercase font-bold tracking-wider mb-1">Monthly Leakage</p>
                <p className="text-2xl font-bold text-white">${stats.monthly.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-white/40 text-xs uppercase font-bold tracking-wider mb-1">Active Trials</p>
                <p className="text-2xl font-bold text-white">{subscriptions.filter(s => s.status === 'active').length}</p>
              </div>
            </div>
          </div>
          <div className="hidden md:block h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {stats.chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(value: number) => [`$${value.toLocaleString()}`, 'Annual Cost']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-emerald-500/10 blur-[100px] -mr-32 -mt-32" />
      </motion.section>
      {/* Analytics Breakdown */}
      {stats.chartData.length > 0 && (
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-card border rounded-3xl p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="w-5 h-5 text-primary" />
              <h3 className="font-bold text-lg">Savings by Category</h3>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.chartData} layout="vertical" margin={{ left: 20, right: 40 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.1} />
                  <XAxis type="number" hide />
                  <YAxis 
                    dataKey="name" 
                    type="category" 
                    width={100} 
                    axisLine={false} 
                    tickLine={false}
                    className="text-xs font-medium"
                  />
                  <Tooltip 
                    cursor={{ fill: 'transparent' }}
                    formatter={(value: number) => [`$${value.toLocaleString()}`, 'Potential Savings']}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                    {stats.chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-card border rounded-3xl p-6 shadow-sm flex flex-col justify-center space-y-6">
            <div className="flex items-center gap-2">
              <PieChartIcon className="w-5 h-5 text-emerald-500" />
              <h3 className="font-bold text-lg">Efficiency Score</h3>
            </div>
            <div className="text-center space-y-2">
              <div className="text-5xl font-black text-primary">
                {Math.round((stats.annual / (stats.annual + 1200)) * 100)}%
              </div>
              <p className="text-sm text-muted-foreground">Percentage of your monthly recurring revenue identified as potential savings.</p>
            </div>
            <div className="pt-4 border-t space-y-3">
              {stats.chartData.slice(0, 3).map((item, idx) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[idx] }} />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-bold">${item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      {/* Subscription Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
             <h3 className="text-2xl font-bold tracking-tight">Identified Subscriptions</h3>
             <Badge variant="secondary" className="rounded-full">{subscriptions.length}</Badge>
          </div>
          <span className="px-3 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-full text-[10px] font-black uppercase tracking-widest">
            Live Intelligence
          </span>
        </div>
        {subscriptions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center space-y-4 border-2 border-dashed rounded-3xl bg-muted/20">
            <Search className="w-16 h-16 text-muted-foreground/20" />
            <div className="max-w-xs mx-auto">
              <p className="font-bold text-xl">Clean Slate Found</p>
              <p className="text-muted-foreground text-sm">We couldn't find any recurring charges in your receipts. Your finances look lean!</p>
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