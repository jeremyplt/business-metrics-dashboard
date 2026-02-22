import { SourceConfig } from "@/types/metrics";

export const sources: SourceConfig[] = [
  {
    name: "Shinobi Japanese (iOS)",
    source: "app-store",
    icon: "📱",
    color: "#007AFF",
    metrics: [
      { key: "downloads", label: "Downloads", format: "number" },
      { key: "activeDevices", label: "Active Devices", format: "number" },
      { key: "rating", label: "Rating", format: "number" },
      { key: "reviews", label: "Reviews", format: "number" },
      { key: "crashes", label: "Crash Free %", format: "percent" },
    ],
  },
  {
    name: "Shinobi Japanese (Android)",
    source: "play-store",
    icon: "🤖",
    color: "#34A853",
    metrics: [
      { key: "downloads", label: "Installs", format: "number" },
      { key: "activeDevices", label: "Active Devices", format: "number" },
      { key: "rating", label: "Rating", format: "number" },
      { key: "anr", label: "ANR Free %", format: "percent" },
    ],
  },
  {
    name: "Self Made Theme (Shopify)",
    source: "shopify",
    icon: "🛍️",
    color: "#96BF48",
    metrics: [
      { key: "revenue", label: "Revenue", format: "currency" },
      { key: "activeInstalls", label: "Active Installs", format: "number" },
      { key: "supportTickets", label: "Open Tickets", format: "number" },
      { key: "rating", label: "Rating", format: "number" },
    ],
  },
  {
    name: "YouTube",
    source: "youtube",
    icon: "🎬",
    color: "#FF0000",
    metrics: [
      { key: "subscribers", label: "Subscribers", format: "number" },
      { key: "views30d", label: "Views (30d)", format: "number" },
      { key: "watchHours30d", label: "Watch Hours (30d)", format: "duration" },
      { key: "revenue30d", label: "Revenue (30d)", format: "currency" },
    ],
  },
  {
    name: "Skool Community",
    source: "skool",
    icon: "🎓",
    color: "#6366F1",
    metrics: [
      { key: "members", label: "Members", format: "number" },
      { key: "activeMembers", label: "Active (30d)", format: "number" },
      { key: "mrr", label: "MRR", format: "currency" },
      { key: "churnRate", label: "Churn Rate", format: "percent" },
    ],
  },
  {
    name: "RevenueCat (Subscriptions)",
    source: "revenue-cat",
    icon: "💰",
    color: "#F59E0B",
    metrics: [
      { key: "mrr", label: "MRR", format: "currency" },
      { key: "activeSubscribers", label: "Active Subscribers", format: "number" },
      { key: "trialConversion", label: "Trial → Paid", format: "percent" },
      { key: "churnRate", label: "Monthly Churn", format: "percent" },
    ],
  },
];
