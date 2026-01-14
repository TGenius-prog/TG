# TG - Vite Project with Vercel Speed Insights

A modern Vite project configured with Vercel Speed Insights for web performance monitoring.

## Features

- ⚡ **Vite** - Next generation frontend tooling
- 📊 **Vercel Speed Insights** - Real user monitoring and performance metrics
- 📝 **TypeScript** - Full type safety
- 🎨 **Modern CSS** - Responsive design

## Getting Started

### Prerequisites

- Node.js 16+ or Bun
- Package manager (npm, pnpm, yarn, or bun)

### Installation

```bash
# Using pnpm (recommended)
pnpm install

# Using npm
npm install

# Using yarn
yarn install

# Using bun
bun install
```

### Development

Start the development server:

```bash
pnpm dev
```

The app will open at `http://localhost:3000`

### Build

Build for production:

```bash
pnpm build
```

### Preview

Preview production build locally:

```bash
pnpm preview
```

## Vercel Speed Insights Integration

This project includes Vercel Speed Insights for monitoring real user performance metrics.

For detailed setup instructions, see [SPEED_INSIGHTS_SETUP.md](./SPEED_INSIGHTS_SETUP.md)

Key files:
- `src/main.ts` - Speed Insights initialization
- `vite.config.ts` - Vite configuration

## Project Structure

```
├── src/
│   ├── main.ts        # Entry point with Speed Insights
│   └── style.css      # Global styles
├── index.html         # HTML entry point
├── vite.config.ts     # Vite configuration
├── tsconfig.json      # TypeScript configuration
└── package.json       # Dependencies and scripts
```

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

## Deployment

Deploy to Vercel:

```bash
vercel deploy
```

Or connect your Git repository for automatic deployments.

## Learn More

- [Vite Documentation](https://vitejs.dev)
- [Vercel Speed Insights](https://vercel.com/docs/speed-insights)
- [TypeScript Documentation](https://www.typescriptlang.org/)
