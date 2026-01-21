# Trade Minders Ltd - Dropshipping E-commerce Platform

A premium e-commerce platform built with Next.js 16, TypeScript, Tailwind CSS v4, and Framer Motion.

## 🔐 Admin Access

The custom Admin Panel is accessible at `/admin`.

**Credentials:**
- **Email**: `viraj@gmail.com`
- **Password**: `viraj1111`

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **State Management**: Zustand
- **Backend**: Supabase (auth, database, storage)
- **Notifications**: React Hot Toast

## Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn
- Supabase account

### Installation

```bash
# Navigate to project directory
cd trade-minders

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your Supabase credentials

# Start development server
npm run dev
```

### Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with Header/Footer
│   ├── page.tsx            # Homepage
│   └── globals.css         # Design system & global styles
├── components/
│   ├── animations/         # Framer Motion wrappers
│   ├── cart/               # Cart components
│   ├── layout/             # Header, Footer
│   └── ui/                 # UI components (Hero, Categories, etc.)
├── lib/
│   ├── stores/             # Zustand stores (cart, wishlist)
│   └── supabase/           # Supabase client configuration
└── types/                  # TypeScript interfaces
```

## Features (Phase 1: Foundation)

- ✅ Next.js 16 with App Router
- ✅ TypeScript strict mode
- ✅ Tailwind CSS v4 with premium design system
- ✅ Framer Motion animations library
- ✅ Responsive Header with mobile menu
- ✅ Footer with navigation links
- ✅ Animated Hero section
- ✅ Featured Categories grid (6 categories)
- ✅ Trending Products section (with cart/wishlist)
- ✅ Newsletter signup section
- ✅ Cart drawer with slide-in animation
- ✅ Zustand cart/wishlist stores with persistence
- ✅ Supabase client setup

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Design System

The design uses a premium color palette:

| Color | Value | Usage |
|-------|-------|-------|
| Primary | `#1a1a2e` | Headers, dark backgrounds |
| Accent | `#d4af37` | CTAs, highlights, gold gradient |
| Background | `#ffffff` | Light mode background |

### Animation Guidelines

All animations use the easing: `[0.25, 0.46, 0.45, 0.94]` for smooth, premium feel.

Key animation components:
- `FadeIn` - Fade with vertical slide
- `StaggerContainer` / `StaggerItem` - Staggered reveals
- `Drawer` - Slide-in panels
- `ScrollReveal` - Viewport-triggered animations

## Company Information

**Trade Minders Ltd**  
Company No. 15428767  
143 Wigley Road, Feltham, England, TW13 5HB  
Incorporated: 20 January 2024

## License

Private - All rights reserved © Trade Minders Ltd
