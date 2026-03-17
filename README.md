

# Song Vibe Check

A comprehensive music analysis platform that uses machine learning to analyze songs and provide deep insights into their emotional characteristics, musical features, and vibe patterns.

## Features

### 🎵 Song Analysis
- **Real-time Prediction**: Analyze songs instantly with our ML-powered prediction engine
- **Manual Predictor**: Upload and analyze individual songs for detailed insights
- **Feature Importance**: Understand which musical elements contribute most to a song's vibe

### 📊 Data Visualization
- **Mood Distribution**: Visualize emotional patterns across your music library
- **Interactive Clustering**: Explore song groupings based on musical similarities
- **Model Performance**: Monitor and analyze the accuracy of our prediction models

### 🎼 Playlist Generation
- **Smart Playlists**: Generate playlists based on desired emotional characteristics
- **Song Search**: Find songs that match specific vibe criteria
- **Data Upload**: Import your music data for personalized analysis

### 🏗️ Technical Features
- **Dashboard Overview**: Comprehensive analytics and insights dashboard
- **Pipeline Visualization**: Understand the data processing workflow
- **Disclaimer Section**: Transparent information about our analysis methods

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI Framework**: Tailwind CSS + Shadcn/ui components
- **Backend**: Supabase (Database + Edge Functions)
- **Charts**: Recharts for data visualization
- **Testing**: Vitest + Playwright
- **Build Tools**: Vite, ESLint, PostCSS

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account (for backend features)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd song-vibe-insight-main
```

2. Install dependencies:
```bash
npm install --legacy-peer-deps
```

3. Set up environment variables:
Create a `.env.local` file with your Supabase credentials:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:8080](http://localhost:8080) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests once
- `npm run test:watch` - Run tests in watch mode

## Project Structure

```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   └── dashboard/    # Dashboard-specific components
├── pages/            # Route components
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
├── data/             # Mock data and constants
└── integrations/     # External service integrations
supabase/
└── functions/        # Edge functions for backend logic
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Built with [Lovable](https://lovable.dev) - AI-powered development platform
- UI components from [Shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide React](https://lucide.dev)
