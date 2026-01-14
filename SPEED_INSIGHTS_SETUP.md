# Vercel Speed Insights Setup Guide

This project has been configured with Vercel Speed Insights integration to track and monitor web performance metrics.

## Prerequisites

- A Vercel account ([sign up for free](https://vercel.com/signup))
- A Vercel project
- The Vercel CLI installed

To install the Vercel CLI:

```bash
# Using pnpm
pnpm i vercel

# Using yarn
yarn i vercel

# Using npm
npm i vercel

# Using bun
bun i vercel
```

## Setup Steps

### 1. Enable Speed Insights in Vercel

1. Go to the [Vercel Dashboard](/dashboard)
2. Select your project
3. Navigate to the **Speed Insights** tab
4. Click **Enable** in the dialog

> **Note:** Enabling Speed Insights will add new routes (scoped at `/_vercel/speed-insights/*`) after your next deployment.

### 2. Install Dependencies

The `@vercel/speed-insights` package is already added to this project.

Install dependencies using your preferred package manager:

```bash
# Using pnpm
pnpm install

# Using yarn
yarn install

# Using npm
npm install

# Using bun
bun install
```

### 3. Speed Insights Integration

This Vite project uses the generic `injectSpeedInsights()` function from `@vercel/speed-insights`. This has been integrated in `src/main.ts`:

```typescript
import { injectSpeedInsights } from '@vercel/speed-insights';

// Initialize Vercel Speed Insights
injectSpeedInsights();
```

The `injectSpeedInsights()` function should only be called once in your application and must run on the client-side.

### 4. Deploy to Vercel

Deploy your app to Vercel using:

```bash
vercel deploy
```

Or connect your Git repository to enable automatic deployments on pushes to the main branch.

> **Note:** If everything is set up correctly, you should see the `/_vercel/speed-insights/script.js` script in the body tag of your page.

### 5. View Your Performance Data

Once deployed and users have visited your site:

1. Go to your [Vercel Dashboard](/dashboard)
2. Select your project
3. Click the **Speed Insights** tab
4. After a few days of visitors, you'll be able to explore your metrics

## Further Reading

- [Learn more about `@vercel/speed-insights` package](/docs/speed-insights/package)
- [Learn about metrics](/docs/speed-insights/metrics)
- [Read about privacy and compliance](/docs/speed-insights/privacy-policy)
- [Explore pricing](/docs/speed-insights/limits-and-pricing)
- [Troubleshooting](/docs/speed-insights/troubleshooting)
