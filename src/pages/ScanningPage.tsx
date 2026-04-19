import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "@/components/ui/progress";
import { Search } from "lucide-react";
import { useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
const SCAN_MESSAGES = [
  "Connecting to your encrypted data...",
  "Scanning receipts from the last 12 months...",
  "Identifying recurring charges...",
  "Finding dormant gym memberships...",
  "Checking for double-billed software...",
  "Calculating potential annual savings...",
  "Finalizing your Deal Room...",
];
export function ScanningPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();
  const seedMutation = useMutation(api.subscriptions.seed);
  const [hasSeeded, setHasSeeded] = useState(false);
  useEffect(() => {
    const totalDuration = 7000; // 7 seconds
    const intervalTime = totalDuration / SCAN_MESSAGES.length;
    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= SCAN_MESSAGES.length - 1) {
          clearInterval(stepInterval);
          return prev;
        }
        return prev + 1;
      });
    }, intervalTime);
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 60);
    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, []);
  useEffect(() => {
    if (progress >= 80 && !hasSeeded) {
      setHasSeeded(true);
      seedMutation().catch(err => console.error("Seeding failed", err));
    }
  }, [progress, hasSeeded, seedMutation]);
  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        navigate("/dashboard");
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [progress, navigate]);
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center max-w-xl mx-auto text-center px-4">
      <motion.div
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="w-20 h-20 rounded-3xl bg-primary/10 flex items-center justify-center mb-8"
      >
        <Search className="w-10 h-10 text-primary" />
      </motion.div>
      <div className="h-20 flex items-center justify-center mb-6 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.p
            key={currentStep}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="text-2xl font-bold tracking-tight"
          >
            {SCAN_MESSAGES[currentStep]}
          </motion.p>
        </AnimatePresence>
      </div>
      <div className="w-full space-y-4">
        <Progress value={progress} className="h-3" />
        <p className="text-sm text-muted-foreground font-medium uppercase tracking-widest">
          {progress}% Deep Scan Active
        </p>
      </div>
      <p className="mt-12 text-sm text-muted-foreground max-w-xs">
        Your data is encrypted end-to-end. Arbi never stores your login credentials.
      </p>
    </div>
  );
}