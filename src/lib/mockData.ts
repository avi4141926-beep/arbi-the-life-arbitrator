import { Subscription } from "@/components/SubscriptionCard";
import { addDays } from "date-fns";
export const MOCK_SUBSCRIPTIONS: Subscription[] = [
  {
    id: "1",
    name: "Netflix",
    monthlyPrice: 19.99,
    category: "Entertainment",
    nextBillingDate: addDays(new Date(), 12),
    logo: "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=128&h=128&fit=crop",
  },
  {
    id: "2",
    name: "Adobe Creative Cloud",
    monthlyPrice: 54.99,
    category: "Software",
    nextBillingDate: addDays(new Date(), 3),
    logo: "https://images.unsplash.com/photo-1531077066248-28564f346061?w=128&h=128&fit=crop",
  },
  {
    id: "3",
    name: "Equinox Gym",
    monthlyPrice: 220.0,
    category: "Health & Fitness",
    nextBillingDate: addDays(new Date(), 24),
    logo: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=128&h=128&fit=crop",
  },
  {
    id: "4",
    name: "Spotify Family",
    monthlyPrice: 16.99,
    category: "Entertainment",
    nextBillingDate: addDays(new Date(), 15),
    logo: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=128&h=128&fit=crop",
  },
  {
    id: "5",
    name: "Cursor AI",
    monthlyPrice: 20.0,
    category: "Productivity",
    nextBillingDate: addDays(new Date(), 8),
    logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=128&h=128&fit=crop",
  },
  {
    id: "6",
    name: "New York Times",
    monthlyPrice: 4.0,
    category: "News",
    nextBillingDate: addDays(new Date(), 2),
    logo: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=128&h=128&fit=crop",
  },
];