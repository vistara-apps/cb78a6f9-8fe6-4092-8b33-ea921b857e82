# EcoTrack - Base Mini App

Track your carbon footprint, earn rewards, and make sustainability social.

## Features

- **Carbon Footprint Dashboard**: Visualize your environmental impact across transport, food, and energy consumption
- **Gamified Challenges**: Join community challenges to reduce your carbon footprint
- **EcoCoin Rewards**: Earn on-chain tokens for achieving sustainability goals
- **Social Integration**: Share achievements and connect with the eco-conscious community via Farcaster
- **Base Network Integration**: Built on Base for fast, low-cost transactions

## Getting Started

1. **Clone and Install**
   ```bash
   git clone <repository-url>
   cd ecotrack-miniapp
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys:
   - `NEXT_PUBLIC_MINIKIT_API_KEY`: Your MiniKit API key
   - `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Architecture

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base Network integration via MiniKit
- **Styling**: Tailwind CSS with custom green theme
- **Components**: Modular TypeScript components
- **State**: React hooks with local state management

## Core Components

- `AppShell`: Main app layout with navigation
- `CarbonFootprintDashboard`: Main dashboard showing carbon impact
- `RewardsSection`: EcoCoin balance and earning opportunities
- `ChallengesSection`: Active sustainability challenges
- `UserProfileCard`: User profile with achievements

## Data Model

The app tracks:
- **Energy consumption** (kWh, cost, source type)
- **Food choices** (meals, diet type, carbon impact)
- **Transport usage** (mode, distance, emissions)
- **Challenges** (participation, progress, rewards)
- **Achievements** (milestones, badges, social proof)

## Deployment

1. **Build the app**
   ```bash
   npm run build
   ```

2. **Deploy to Vercel**
   ```bash
   vercel deploy
   ```

3. **Configure environment variables** in your deployment platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
