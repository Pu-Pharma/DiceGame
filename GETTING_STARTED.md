# Getting Started with WorldOfAISchool

This guide will help you set up and run the WorldOfAISchool platform locally.

## Prerequisites

- Node.js 18+ 
- npm or yarn
- A Supabase account and project
- (Optional) API keys for AI providers (OpenAI, Google AI, Anthropic)

## Installation

### 1. Clone the repository

```bash
cd /workspace/apps/web
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example environment file and fill in your values:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional AI Provider Keys
OPENAI_API_KEY=sk-...
GOOGLE_AI_API_KEY=...
ANTHROPIC_API_KEY=...
```

### 4. Set up Supabase database

Run the migration in your Supabase SQL Editor:

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy the contents of `supabase/migrations/001_initial_schema.sql`
4. Paste and run the migration

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
apps/web/
├── src/
│   ├── app/              # Next.js pages & layouts
│   ├── components/       # Reusable UI components
│   ├── features/         # Feature-specific modules
│   │   ├── admin/        # Admin CMS
│   │   ├── courses/      # Course management
│   │   ├── blogs/        # Blog automation
│   │   ├── roadmaps/     # Roadmap scraper
│   │   ├── quizzes/      # Quiz engine
│   │   ├── assignments/  # Assignment engine
│   │   ├── videos/       # AI video generator
│   │   └── ai/           # AI agents
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Utilities & configs
│   ├── services/         # API services
│   ├── store/            # Zustand state management
│   └── types/            # TypeScript types
supabase/
├── migrations/           # Database migrations
└── functions/            # Edge functions
```

## Key Features

### Phase 1 (MVP)
- ✅ Authentication (Supabase Auth)
- ✅ Admin CMS structure
- ✅ Roadmap Import service
- ✅ Course Generator AI service
- ✅ Quiz Generator service
- ✅ LMS structure
- ✅ Blog CMS structure

### Phase 2 (Coming Soon)
- AI Video Generation (Remotion)
- Assignments system
- Certificate generation
- SEO Automation

### Phase 3 (Future)
- AI Tutor (Specialist brains)
- Gamification (XP, badges, leaderboards)
- Community features
- Career Hub

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture Overview

### AI Layer Routing
- **Fast Tasks** → Google Gemini (quizzes, course structure)
- **Complex Reasoning** → OpenAI (assignments, video scripts)
- **Long Content** → Anthropic Claude (lessons, blog posts)

### Core Services
- `ai.service.ts` - AI generation with smart routing
- `roadmap.service.ts` - Roadmap scraping & knowledge extraction
- `supabase.ts` - Database client

### State Management
- Zustand stores for global state
- TanStack Query for server state (to be implemented)

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT
