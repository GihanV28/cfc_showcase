# Ceylon Food Corner - Complete Implementation Guide

## Table of Contents
1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Setup Instructions](#setup-instructions)
5. [Environment Variables](#environment-variables)
6. [Sanity CMS Setup](#sanity-cms-setup)
7. [Frontend Implementation](#frontend-implementation)
8. [State Management](#state-management)
9. [API Routes](#api-routes)
10. [Deployment Guide](#deployment-guide)

---

## Project Overview

Ceylon Food Corner (CFC) is a food ordering platform for a Sri Lankan restaurant with two locations (Colombo and Kandy). The platform features:

- **Location-based menus** - Different items available at each outlet
- **Multiple menu categories** - Breakfast, Lunch, Dinner, Snacks, Set Menu, Party Menu
- **Shopping cart** - Add items, adjust quantities, remove items
- **Telegram integration** - Orders sent via Telegram to restaurant
- **Admin CMS** - Daily menu management via Sanity.io
- **Contact form** - Email integration via Resend

---

## Tech Stack

| Component | Technology |
|-----------|------------|
| Frontend | Next.js 14+ (App Router) |
| Styling | Tailwind CSS |
| CMS | Sanity.io (Free Tier) |
| State Management | Zustand |
| Email | Resend |
| Icons | Lucide React |
| Notifications | Sonner |
| Hosting | Vercel |
| Image CDN | Sanity Image CDN |

---

## Project Structure

```
ceylon-food-corner/
├── public/
│   ├── logo.png
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx                      # Location selection
│   │   │   ├── home/
│   │   │   │   └── page.tsx                  # Landing page
│   │   │   ├── menu/
│   │   │   │   ├── breakfast/page.tsx
│   │   │   │   ├── lunch/page.tsx
│   │   │   │   ├── dinner/page.tsx
│   │   │   │   ├── snacks/page.tsx
│   │   │   │   ├── set-menu/page.tsx
│   │   │   │   └── party/page.tsx
│   │   │   ├── cart/page.tsx
│   │   │   └── order-success/page.tsx
│   │   ├── api/
│   │   │   ├── revalidate/route.ts
│   │   │   └── contact/route.ts
│   │   ├── studio/[[...tool]]/page.tsx       # Sanity Studio
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   └── Footer.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── AboutUs.tsx
│   │   │   ├── Services.tsx
│   │   │   ├── MenuSection.tsx
│   │   │   └── ContactSection.tsx
│   │   ├── menu/
│   │   │   ├── MenuCard.tsx
│   │   │   ├── MenuGrid.tsx
│   │   │   └── MenuHeader.tsx
│   │   ├── cart/
│   │   │   ├── CartItem.tsx
│   │   │   ├── CartSummary.tsx
│   │   │   ├── DeliveryForm.tsx
│   │   │   └── CheckoutButton.tsx
│   │   ├── location/
│   │   │   ├── LocationSelector.tsx
│   │   │   └── LocationDropdown.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Card.tsx
│   │       └── Input.tsx
│   ├── lib/
│   │   ├── stores/
│   │   │   ├── cartStore.ts
│   │   │   └── locationStore.ts
│   │   └── utils/
│   │       ├── telegram.ts
│   │       ├── formatters.ts
│   │       └── cn.ts
│   ├── sanity/
│   │   ├── schemas/
│   │   │   ├── location.ts
│   │   │   ├── category.ts
│   │   │   ├── menuItem.ts
│   │   │   ├── setMenu.ts
│   │   │   └── index.ts
│   │   ├── lib/
│   │   │   ├── client.ts
│   │   │   ├── image.ts
│   │   │   └── queries.ts
│   │   └── structure.ts
│   └── types/
│       └── index.ts
├── sanity.config.ts
├── sanity.cli.ts
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── .env.local
```

---

## Setup Instructions

### Step 1: Create Next.js Project

```bash
npx create-next-app@latest ceylon-food-corner --typescript --tailwind --eslint --app --src-dir
cd ceylon-food-corner
```

### Step 2: Install Dependencies

```bash
# Sanity
npm install next-sanity @sanity/image-url @sanity/vision sanity sanity-plugin-media

# State Management
npm install zustand

# UI & Utilities
npm install lucide-react sonner clsx tailwind-merge

# Email
npm install resend

# Date handling
npm install date-fns
```

### Step 3: Initialize Sanity

```bash
# Create Sanity project (follow prompts)
npx sanity@latest init --env

# Select:
# - Create new project
# - Project name: Ceylon Food Corner
# - Default dataset: production
# - Project output path: (current directory)
# - TypeScript: Yes
# - Package manager: npm
```

---

## Environment Variables

Create `.env.local` in the project root:

```env
# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01
SANITY_API_TOKEN=your_api_token

# Resend (Email)
RESEND_API_KEY=your_resend_api_key

# Telegram
NEXT_PUBLIC_TELEGRAM_COLOMBO=@ceylon_food_colombo
NEXT_PUBLIC_TELEGRAM_KANDY=@ceylon_food_kandy

# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Revalidation Secret
REVALIDATION_SECRET=your_random_secret_key
```

---

## Sanity CMS Setup

The Sanity schemas and configuration files are in the next sections. After setting up, access the admin panel at `/studio`.

---

## Deployment Guide

### Deploy to Vercel

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/ceylon-food-corner.git
git push -u origin main
```

2. **Deploy on Vercel**
- Go to [vercel.com](https://vercel.com)
- Import your GitHub repository
- Add environment variables
- Deploy

3. **Configure Sanity CORS**
- Go to Sanity Management Console
- Add your production URL to CORS origins
- Enable credentials

4. **Set up Sanity Webhook** (for cache revalidation)
- Go to API → Webhooks
- Create webhook pointing to `https://yourdomain.com/api/revalidate`
- Add your secret
- Trigger on: Create, Update, Delete
- Filter: `_type in ["menuItem", "setMenu", "category"]`

### Custom Domain

1. Add domain in Vercel dashboard
2. Update DNS records
3. Update CORS in Sanity
4. Update environment variables

---

## Admin Workflow

### Daily Menu Management

1. Navigate to `yourdomain.com/studio`
2. Click "Menu Items"
3. Create new items with:
   - Name, Description, Image
   - Price (in LKR)
   - Category selection
   - Location availability
   - Available date (for scheduling)
4. Click "Publish"

Items appear automatically based on their available date!
