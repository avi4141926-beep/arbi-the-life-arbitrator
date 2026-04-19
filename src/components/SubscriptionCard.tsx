import React, { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Calendar, Trash2, CheckCircle2, Loader2, AlertTriangle } from "lucide-react";
import { format } from "date-fns";
import { useMutation } from "convex/react";
import { api } from "@convex/_generated/api";
import { Doc } from "@convex/_generated/dataModel";
import confetti from "canvas-confetti";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
export function SubscriptionCard({ subscription }: { subscription: Doc<"subscriptions"> }) {
  const cancelMutation = useMutation(api.subscriptions.cancel);
  const [isKilling, setIsKilling] = useState(false);
  const handleCancel = async () => {
    setIsKilling(true);
    try {
      await cancelMutation({ id: subscription._id });
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#ef4444", "#ffffff", "#0f172a"]
      });
      toast.success(`${subscription.name} cancellation sequence initiated!`, {
        description: "We are reaching out to the vendor to finalize the cancellation.",
      });
    } catch (error) {
      console.error("Cancellation error:", error);
      toast.error("Failed to trigger Kill Switch. Please try again.");
    } finally {
      setIsKilling(false);
    }
  };
  const isCancelled = subscription.status === "cancelled";
  const isPending = subscription.status === "pending";
  const isBusy = isKilling || isPending;
  return (
    <Card className={`relative overflow-hidden transition-all duration-300 ${isCancelled ? "opacity-60 bg-muted grayscale" : "hover:shadow-xl hover:-translate-y-1"}`}>
      <CardHeader className="flex flex-row items-center gap-4 pb-2">
        <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center text-2xl font-bold overflow-hidden border">
          {subscription.logo ? (
            <img src={subscription.logo} alt={subscription.name} className="w-full h-full object-cover" />
          ) : (
            subscription.name.charAt(0)
          )}
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-lg leading-none">{subscription.name}</h4>
          <p className="text-xs text-muted-foreground mt-1 uppercase font-semibold tracking-wider">
            {subscription.category}
          </p>
        </div>
        <Badge 
          variant={isCancelled ? "secondary" : isPending ? "outline" : "outline"} 
          className={`h-6 capitalize ${isPending ? "animate-pulse border-amber-500 text-amber-500" : ""}`}
        >
          {isPending ? "Processing" : subscription.status}
        </Badge>
      </CardHeader>
      <CardContent className="pt-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-3xl font-black tracking-tight">
            ${subscription.monthlyPrice}<span className="text-sm font-medium text-muted-foreground">/mo</span>
          </div>
          <div className="text-right">
            <div className="text-[10px] uppercase font-bold text-muted-foreground">Annual Cost</div>
            <div className="font-bold text-emerald-500">${(subscription.monthlyPrice * 12).toLocaleString()}</div>
          </div>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground bg-muted/40 p-2 rounded-lg">
          <Calendar className="w-4 h-4" />
          <span>Next Billing: {format(new Date(subscription.nextBillingDate), "MMM d, yyyy")}</span>
        </div>
      </CardContent>
      <CardFooter className="pt-2">
        {isCancelled ? (
          <Button disabled className="w-full h-12 bg-emerald-500/20 text-emerald-700 font-bold border-none">
            <CheckCircle2 className="w-4 h-4 mr-2" /> Cancellation Sent
          </Button>
        ) : isPending ? (
          <Button disabled variant="outline" className="w-full h-12 font-bold animate-pulse">
            <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Pending Approval
          </Button>
        ) : (
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button
                disabled={isBusy}
                variant="destructive"
                className="w-full h-12 font-black text-lg shadow-lg hover:scale-[1.02] active:scale-95 transition-all bg-red-600 hover:bg-red-700"
              >
                {isKilling ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" /> Killing...
                  </>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4 mr-2" /> Kill Switch
                  </>
                )}
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle className="flex items-center gap-2">
                  <AlertTriangle className="text-red-500 w-5 h-5" /> Are you absolutely sure?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  This will trigger an automated cancellation request for your <strong>{subscription.name}</strong> subscription. This action cannot be undone via Arbi.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleCancel} className="bg-red-600 hover:bg-red-700 text-white">
                  Confirm Kill Switch
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
      </CardFooter>
      {isCancelled && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="rotate-[-12deg] border-4 border-emerald-500/50 px-4 py-2 rounded-xl text-3xl font-black text-emerald-500/50 tracking-widest uppercase">
            Cancelled
          </div>
        </div>
      )}
    </Card>
  );
}