# Business Metrics Dashboard

Unified dashboard to view all business metrics in one place.

## Data Sources

| Source | Metrics |
|--------|---------|
| 📱 App Store (iOS) | Downloads, Active Devices, Rating, Crash Rate |
| 🤖 Play Store (Android) | Installs, Active Devices, Rating, ANR Rate |
| 🛍️ Shopify (SMT) | Revenue, Active Installs, Support Tickets |
| 🎬 YouTube | Subscribers, Views, Watch Hours, Revenue |
| 🎓 Skool | Members, Active Members, MRR, Churn |
| 💰 RevenueCat | MRR, Subscribers, Trial Conversion, Churn |

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Integration

Currently uses mock data. To connect real APIs:

1. **RevenueCat**: Set `REVENUECAT_API_KEY` env var
2. **App Store Connect**: Use App Store Connect API with JWT auth
3. **Google Play**: Use Google Play Developer API
4. **Shopify**: Partner API with app credentials
5. **YouTube**: YouTube Data API v3 + YouTube Analytics API
6. **Skool**: No public API - use web scraping or manual input

## Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Recharts (for future charts)
