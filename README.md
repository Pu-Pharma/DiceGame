# WorldOfAISchool

AI-powered course generation and learning platform that automatically creates, manages, and scales educational content in any niche.

## 🚀 Product Vision

One-click generation of complete educational ecosystems from a roadmap URL or topic prompt.

### AI Generates Automatically:
- Learning Roadmap
- Modules & Lessons
- Video Scripts & AI Videos
- Quizzes & Assignments
- Resources & Projects
- Flashcards & Notes
- Certificates
- Blog Articles & Landing Pages
- SEO Content

## 🛠 Tech Stack

### Frontend
- **Framework**: Next.js 15+, React 19, TypeScript
- **UI**: Fluent UI React (Microsoft Fluent Design System)
- **Animation**: Framer Motion
- **State**: Zustand, TanStack Query

### Backend
- **Database**: Supabase (PostgreSQL, Storage, Auth, Realtime, Edge Functions)

### AI Layer
- **LLM Providers**: OpenAI, Google AI Studio (Gemini), Anthropic Claude
- **Routing**: 
  - Fast Tasks → Gemini
  - Complex Reasoning → OpenAI
  - Long Content → Claude

### Video Generation
- **Remotion**: Course Videos, Shorts, Reels, Explainer Videos

## 📁 Project Structure

```
apps/
└── web/
    └── src/
        ├── app/              # Next.js app router pages
        ├── components/       # Shared UI components
        ├── features/         # Feature modules
        │   ├── admin/        # Admin CMS
        │   ├── courses/      # Course management
        │   ├── blogs/        # Blog automation
        │   ├── roadmaps/     # Roadmap scraper
        │   ├── quizzes/      # Quiz engine
        │   ├── assignments/  # Assignment engine
        │   ├── videos/       # AI video generator
        │   └── ai/           # AI agents & brain engine
        ├── lib/              # Utilities & helpers
        ├── services/         # API & external services
        ├── hooks/            # Custom React hooks
        ├── store/            # Zustand stores
        └── types/            # TypeScript types

supabase/
├── migrations/               # Database migrations
├── functions/                # Edge functions
└── storage/                  # Storage buckets config
```

## 🏗 Core Architecture

```
Admin
  │
  ▼
Roadmap Import
  │
  ▼
Knowledge Extraction Engine
  │
  ▼
Course Generator AI
  │
  ├── Modules
  ├── Lessons
  ├── Videos
  ├── Quizzes
  ├── Assignments
  ├── Resources
  └── Projects
  │
  ▼
Publishing Engine
  │
  ├── LMS
  ├── Blog
  ├── SEO Pages
  └── Certificates
  │
  ▼
Students
```

## 🎯 MVP Priorities

### Phase 1
- [ ] Authentication
- [ ] Admin CMS
- [ ] Roadmap Import
- [ ] Course Generator
- [ ] Quiz Generator
- [ ] LMS
- [ ] Blog CMS

### Phase 2
- [ ] AI Videos
- [ ] Assignments
- [ ] Certificates
- [ ] SEO Automation

### Phase 3
- [ ] AI Tutor
- [ ] Gamification
- [ ] Community
- [ ] Career Hub

## 🧠 AI Agent System

1. **Research Agent** - Collects information
2. **Curriculum Agent** - Creates structure
3. **Content Agent** - Creates lessons
4. **Quiz Agent** - Creates quizzes
5. **SEO Agent** - Creates blogs
6. **Video Agent** - Creates scripts
7. **Publishing Agent** - Publishes content

## 📊 Database Schema

Core tables include:
- users, profiles
- courses, modules, lessons, lesson_resources
- quizzes, quiz_questions
- assignments, projects
- certificates
- blog_posts, blog_categories
- roadmaps, roadmap_nodes
- ai_generations
- enrollments, progress, reviews
- payments, notifications

## 🎓 Features

### Student Learning System
- Progress tracking
- Streaks & XP
- Certificates
- Learning paths

### Gamification
- XP & Coins
- Badges
- Leaderboards
- Daily Challenges

### AI Study Tools
- Flashcards
- Mind Maps
- Notes & Summaries
- Interview Questions
- Revision Sheets

### AI Brain Engine
Specialist AI tutors for each niche:
- Developer Brain (React, Next.js, Databases)
- Designer Brain (UX, UI, Figma)
- Marketing Brain (SEO, Ads, Funnels)
- Sales Brain (Closing, Offers, Persuasion)

## 🌐 SEO Architecture

```
/learn/[topic]
/course/[topic]
/blog/[article]
/career/[role]
```

## 📝 License

MIT
