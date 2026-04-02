# Gas Springs India

A production-ready B2B industrial website for Gas Springs India — a subsidiary of Saavia Impex Private Limited.

## Tech Stack
- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **MongoDB** (optional — falls back to static data)
- **Google Fonts** (Rajdhani, Exo 2, Space Mono)

## Features
- Dark theme with glassmorphism UI
- Product catalog with search & category filter
- Product detail pages with WhatsApp "Get Quote"
- Spring Force Calculator with product recommendations
- Fully responsive (mobile-first)
- WhatsApp B2B integration
- Static product data (no DB required to start)

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.example .env.local
# Edit .env.local with your MongoDB URI and WhatsApp number

# 3. Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description | Example |
|---|---|---|
| `MONGODB_URI` | MongoDB connection string (optional) | `mongodb+srv://...` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number with country code | `919876543210` |

> **Note:** MongoDB is optional. The app uses static product data from `src/lib/products.ts` and works without a database connection.

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, categories, featured products, calculator CTA |
| `/products` | Product listing with search & filter |
| `/products/[sku]` | Product detail with specs & WhatsApp quote |
| `/calculator` | Spring force calculator with recommendations |
| `/about` | About page — company info, industries served |

## API Routes

| Endpoint | Method | Description |
|---|---|---|
| `/api/products` | GET | List products (supports `?category=` and `?search=`) |
| `/api/calculator` | POST | Calculate force and get recommendations |

## Calculator Formula

```
F = (mass × 9.81 × stroke) / 2

Where:
  F      = Required spring force (Newtons)
  mass   = Load weight (kg)
  stroke = Stroke length (mm)
  ÷ 2    = For 2-spring installations (safety factor)
```

## WhatsApp Integration

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to your business WhatsApp number (with country code, no `+`).

Example: `919876543210` for Indian number +91 98765 43210.

## Deployment

```bash
# Production build
npm run build
npm start

# Or deploy to Vercel
vercel --prod
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with Navbar + Footer
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles + Tailwind
│   ├── not-found.tsx       # 404 page
│   ├── about/
│   │   └── page.tsx        # About page
│   ├── products/
│   │   ├── page.tsx        # Products listing (client)
│   │   └── [sku]/
│   │       └── page.tsx    # Product detail page
│   ├── calculator/
│   │   └── page.tsx        # Calculator (client)
│   └── api/
│       ├── products/
│       │   └── route.ts    # Products API
│       └── calculator/
│           └── route.ts    # Calculator API
├── components/
│   ├── Navbar.tsx          # Responsive navbar
│   ├── Footer.tsx          # Footer with links
│   └── ProductCard.tsx     # Reusable product card
└── lib/
    ├── products.ts         # Product data + types
    ├── mongodb.ts          # MongoDB connection
    └── whatsapp.ts         # WhatsApp URL helpers
```
