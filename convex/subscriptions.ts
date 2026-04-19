import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
export const list = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];
    return await ctx.db
      .query("subscriptions")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .collect();
  },
});
export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    const existing = await ctx.db
      .query("subscriptions")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .first();
    if (existing) return;
    const mockData = [
      {
        name: "Netflix",
        monthlyPrice: 19.99,
        category: "Entertainment",
        nextBillingDate: Date.now() + 12 * 24 * 60 * 60 * 1000,
        logo: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=128&h=128&fit=crop",
      },
      {
        name: "Adobe Creative Cloud",
        monthlyPrice: 54.99,
        category: "Software",
        nextBillingDate: Date.now() + 3 * 24 * 60 * 60 * 1000,
        logo: "https://images.unsplash.com/photo-1531077066248-28564f346061?w=128&h=128&fit=crop",
      },
      {
        name: "Equinox Gym",
        monthlyPrice: 220.0,
        category: "Health & Fitness",
        nextBillingDate: Date.now() + 24 * 24 * 60 * 60 * 1000,
        logo: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=128&h=128&fit=crop",
      },
      {
        name: "Spotify Family",
        monthlyPrice: 16.99,
        category: "Entertainment",
        nextBillingDate: Date.now() + 15 * 24 * 60 * 60 * 1000,
        logo: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=128&h=128&fit=crop",
      },
      {
        name: "Cursor AI",
        monthlyPrice: 20.0,
        category: "Productivity",
        nextBillingDate: Date.now() + 8 * 24 * 60 * 60 * 1000,
        logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=128&h=128&fit=crop",
      },
      {
        name: "New York Times",
        monthlyPrice: 4.0,
        category: "News",
        nextBillingDate: Date.now() + 2 * 24 * 60 * 60 * 1000,
        logo: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=128&h=128&fit=crop",
      },
    ];
    for (const sub of mockData) {
      await ctx.db.insert("subscriptions", {
        ...sub,
        userId,
        status: "active",
      });
    }
  },
});
export const cancel = mutation({
  args: { id: v.id("subscriptions") },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Unauthorized");
    const subscription = await ctx.db.get(args.id);
    if (!subscription || subscription.userId !== userId) {
      throw new Error("Subscription not found");
    }
    // Set to 'pending' to reflect processing state as per phase 3 requirement
    await ctx.db.patch(args.id, { status: "pending" });
  },
});