# 🛍️ ShopNext — Full Stack E-Commerce App (Next.js 14)

A clean, responsive e-commerce application built with Next.js 14 App Router, TypeScript, and CSS Modules.

## ✨ Features

- **Homepage** — Hero, category browse, featured products, and "Why Us" section
- **Products Page** — Filter by category, search, sort (price / rating / name)
- **Product Detail** — Image, rating, pricing with discount, related products
- **Cart** — Add/remove items, update quantities, order summary
- **Services Page** — Service cards + pricing plans
- **Contact Page** — Validated form with API route
- **Responsive** — Works on mobile, tablet, and desktop

## 🗂️ Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout (wraps everything in CartProvider)
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles + utility classes
│   ├── products/
│   │   ├── page.tsx        # Product listing with filters
│   │   └── [id]/page.tsx   # Product detail page
│   ├── cart/page.tsx       # Shopping cart
│   ├── services/page.tsx   # Services & pricing
│   ├── contact/page.tsx    # Contact form
│   └── api/
│       ├── products/route.ts  # GET /api/products
│       ├── cart/route.ts      # GET/POST/DELETE /api/cart
│       └── contact/route.ts   # POST /api/contact
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx      # Sticky navbar with cart count
│   │   └── Footer.tsx      # Footer with links
│   └── product/
│       └── ProductCard.tsx  # Reusable product card
├── lib/
│   ├── products.ts         # Mock data + helper functions
│   └── cartContext.tsx     # Cart state (React Context + useReducer)
└── types/index.ts          # TypeScript types
```

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm start
```

## 🔌 API Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | List products (supports `?category=`, `?search=`, `?limit=`) |
| GET | `/api/cart` | Get current cart |
| POST | `/api/cart` | Add/update cart item `{ productId, quantity }` |
| DELETE | `/api/cart?productId=1` | Remove item (omit productId to clear cart) |
| POST | `/api/contact` | Submit contact form `{ name, email, subject, message }` |
| GET | `/api/contact` | View all submissions (for admin use) |

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: CSS Modules + global utility classes
- **State**: React Context + useReducer (no extra dependencies)
- **Images**: next/image with dummyjson CDN
- **Data**: Mock data in `src/lib/products.ts` (sourced from dummyjson.com)

## 📦 Dependencies

Only the essential Next.js defaults — no UI libraries, no extra state managers.
