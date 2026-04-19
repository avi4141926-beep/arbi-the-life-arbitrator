import React from "react";
import { Outlet, Link } from "react-router-dom";
import { ShieldCheck, Lock } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Toaster } from "@/components/ui/sonner";
export function AppLayout(): JSX.Element {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/10">
      {/* Minimal Top Nav */}
      <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold text-xl group-hover:scale-105 transition-transform">
              A
            </div>
            <span className="font-display font-bold text-xl tracking-tight">Arbi</span>
          </Link>
          <div className="flex items-center gap-4">
            <ThemeToggle className="static" />
          </div>
        </div>
      </header>
      {/* Main Content Area */}
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-8 md:py-10 lg:py-12">
            <Outlet />
          </div>
        </div>
      </main>
      {/* Trust Footer */}
      <footer className="border-t bg-muted/30 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
            <Lock className="w-4 h-4 text-emerald-500" />
            <span>Bank-level 256-bit encryption. We only scan financial receipts.</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground/60">
            <span>© 2024 Arbi Technologies</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> SOC2 Compliant
            </span>
          </div>
        </div>
      </footer>
      <Toaster richColors position="top-center" />
    </div>
  );
}