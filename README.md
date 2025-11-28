# BTC Reserve Pool Dashboard

A modern, responsive dashboard for tracking and managing a Bitcoin reserve pool across multiple companies.

## Features

- 📊 **Real-time BTC Price Tracking** - Live Bitcoin price updates via CoinGecko API
- 📈 **Interactive Charts** - Visualize BTC growth and pool allocation
- 🎨 **Dark/Light Mode** - Toggle between themes with persistent preferences
- 💼 **Multi-Company Pool Management** - Track allocations across companies
- 📅 **Acquisition Timeline** - View historical BTC purchases
- 🎯 **Projection Calculator** - Simulate future pool values from $70k to $1M BTC
- 🏛️ **Governance Panel** - Track and vote on proposals
- 🧮 **Pool Participation Simulator** - Interactive investment calculator with staking projections

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Recharts** - Chart library
- **Lucide React** - Icons
- **CoinGecko API** - Real-time BTC prices

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:4000`

## GitHub Pages Deployment

This project is configured for GitHub Pages deployment. The dashboard is automatically deployed when you push to the `main` branch.

**Live URL:** https://mwtre.github.io/BTCmw3_reserver/

### Manual Deployment Steps

1. Go to your repository settings on GitHub
2. Navigate to "Pages" in the left sidebar
3. Under "Source", select "GitHub Actions"
4. The workflow will automatically deploy on every push to `main`

## Project Structure

```
src/
├── components/          # React components
│   ├── Charts/         # Chart components
│   ├── Header/         # Header component
│   └── ...
├── contexts/           # React contexts
│   └── ThemeContext.tsx
├── hooks/              # Custom React hooks
│   └── useBTCPrice.ts
├── data/               # Mock data
│   └── mockData.js
├── utils/              # Utility functions
│   └── formatters.js
├── App.tsx             # Main app component
└── main.tsx            # Entry point
```

## Environment Variables

Currently, the app uses public APIs that don't require API keys. If you need to use a different API or add authentication, create a `.env` file:

```env
VITE_BTC_API_URL=https://api.coingecko.com/api/v3
VITE_API_KEY=your_api_key_here
```

## Features in Detail

### Real-time BTC Price
- Fetches live Bitcoin price from CoinGecko API
- Updates every 30 seconds
- Falls back to initial price on API errors

### Theme Management
- Dark/light mode toggle
- Preferences saved to localStorage
- Smooth theme transitions

### Error Handling
- Error boundaries catch component errors
- Graceful error messages
- Automatic error recovery

### Pool Participation Simulator
- Interactive deposit calculator
- Shows projections from $70k to $1M BTC prices
- Real-time calculation of pool share, BTC exposure, and returns
- Displays profit and multiple for each price scenario

## Development

### Adding New Components

1. Create component in `src/components/`
2. Use TypeScript for type safety
3. Access theme via `useTheme()` hook
4. Wrap in ErrorBoundary if needed

### Styling

- Use Tailwind CSS classes
- Theme-aware colors via context
- Responsive design with Tailwind breakpoints

## Build & Deploy

```bash
# Production build
npm run build

# Output will be in dist/
```

The GitHub Actions workflow automatically builds and deploys to GitHub Pages on every push to `main`.

## License

MIT

## Contributing

Contributions welcome! Please open an issue or submit a PR.
