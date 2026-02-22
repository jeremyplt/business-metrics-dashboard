import { DashboardData } from "@/types/metrics";

/**
 * Mock data for development.
 * Replace with real API integrations for production.
 */
export const mockData: DashboardData = {
  lastUpdated: new Date().toISOString(),
  sources: {
    "app-store": {
      connected: true,
      lastSync: new Date().toISOString(),
      metrics: {
        downloads: 12450,
        activeDevices: 8200,
        rating: 4.8,
        reviews: 342,
        crashes: 99.2,
      },
    },
    "play-store": {
      connected: true,
      lastSync: new Date().toISOString(),
      metrics: {
        downloads: 8900,
        activeDevices: 5100,
        rating: 4.6,
        anr: 99.5,
      },
    },
    shopify: {
      connected: true,
      lastSync: new Date().toISOString(),
      metrics: {
        revenue: 4250,
        activeInstalls: 890,
        supportTickets: 3,
        rating: 4.9,
      },
    },
    youtube: {
      connected: true,
      lastSync: new Date().toISOString(),
      metrics: {
        subscribers: 15200,
        views30d: 89000,
        watchHours30d: 4200,
        revenue30d: 850,
      },
    },
    skool: {
      connected: true,
      lastSync: new Date().toISOString(),
      metrics: {
        members: 420,
        activeMembers: 280,
        mrr: 12600,
        churnRate: 4.2,
      },
    },
    "revenue-cat": {
      connected: true,
      lastSync: new Date().toISOString(),
      metrics: {
        mrr: 8500,
        activeSubscribers: 2100,
        trialConversion: 32.5,
        churnRate: 6.8,
      },
    },
    firebase: {
      connected: true,
      lastSync: new Date().toISOString(),
      metrics: {
        dau: 3200,
        mau: 12500,
        avgSessionDuration: 8.5,
      },
    },
  },
};
