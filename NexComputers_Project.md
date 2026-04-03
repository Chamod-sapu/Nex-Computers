# 🖥️ Nex Computers — Full-Stack Web Application

> **Tech Stack:** React + Vite · Tailwind CSS · Lucide React · Supabase (BaaS)

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack & Dependencies](#tech-stack--dependencies)
3. [Supabase Setup](#supabase-setup)
4. [Database Schema](#database-schema)
5. [Folder Structure](#folder-structure)
6. [Features Specification](#features-specification)
7. [Pages & Components](#pages--components)
8. [3D Scroll Animations](#3d-scroll-animations)
9. [Environment Variables](#environment-variables)
10. [AI Prompt (Copy & Paste Ready)](#ai-prompt)

---

## Project Overview

**Nex Computers** is a leading IT solution provider based in Kurunegala, Sri Lanka. This web application is a full-featured e-commerce platform for purchasing custom-build Desktop PCs, Gaming computers, branded Laptops, accessories, networking hardware, software, and more. It also supports services like PC/Laptop repair, CCTV installation, and POS system setup.

The landing page features **premium 3D scroll-triggered animations** using `Three.js` / CSS 3D transforms and `Framer Motion` for an immersive, cinematic feel.

---

## Tech Stack & Dependencies

```bash
# Create project
npm create vite@latest nex-computers -- --template react
cd nex-computers

# Core dependencies
npm install @supabase/supabase-js
npm install framer-motion
npm install three @react-three/fiber @react-three/drei
npm install react-router-dom
npm install lucide-react
npm install react-hot-toast
npm install @headlessui/react
npm install swiper
npm install react-intersection-observer
npm install zustand

# Dev dependencies
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

**tailwind.config.js** — extend with custom theme:
```js
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        nex: {
          primary: "#0f172a",       // Deep navy
          accent: "#3b82f6",        // Electric blue
          glow: "#60a5fa",          // Glow blue
          dark: "#020617",          // Jet black
          card: "#1e293b",          // Card bg
          text: "#e2e8f0",          // Light text
          muted: "#94a3b8",         // Muted text
          red: "#ef4444",           // Sale/discount red
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Orbitron", "sans-serif"], // For headings
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "glow-pulse": "glow 2s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          "0%, 100%": { boxShadow: "0 0 20px #3b82f680" },
          "50%": { boxShadow: "0 0 40px #3b82f6cc" },
        },
      },
    },
  },
  plugins: [],
};
```

---

## Supabase Setup

### 1. Create a Supabase project at [supabase.com](https://supabase.com)

### 2. Create `src/lib/supabase.js`

```js
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

### 3. Enable Row Level Security (RLS) on all tables

### 4. Enable Supabase Auth (Email/Password + Google OAuth)

---

## Database Schema

Run these SQL queries in the **Supabase SQL Editor**:

```sql
-- PROFILES (extends auth.users)
create table profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  phone text,
  address text,
  avatar_url text,
  role text default 'customer', -- 'customer' | 'admin'
  created_at timestamptz default now()
);

-- CATEGORIES
create table categories (
  id serial primary key,
  name text not null,
  slug text unique not null,
  parent_id int references categories(id),
  image_url text,
  icon text,
  created_at timestamptz default now()
);

-- BRANDS
create table brands (
  id serial primary key,
  name text not null,
  logo_url text,
  category_id int references categories(id)
);

-- PRODUCTS
create table products (
  id serial primary key,
  name text not null,
  slug text unique not null,
  description text,
  price_lkr numeric not null,
  price_usd numeric,
  discount_percent int default 0,
  stock int default 0,
  category_id int references categories(id),
  brand_id int references brands(id),
  images text[],          -- array of image URLs
  specs jsonb,            -- flexible specs: {"cpu": "i5", "ram": "16GB"}
  is_featured boolean default false,
  is_used boolean default false,
  warranty text,
  created_at timestamptz default now()
);

-- CART
create table cart_items (
  id serial primary key,
  user_id uuid references auth.users on delete cascade,
  product_id int references products(id) on delete cascade,
  quantity int default 1,
  created_at timestamptz default now(),
  unique(user_id, product_id)
);

-- WISHLIST
create table wishlist (
  id serial primary key,
  user_id uuid references auth.users on delete cascade,
  product_id int references products(id) on delete cascade,
  created_at timestamptz default now(),
  unique(user_id, product_id)
);

-- ORDERS
create table orders (
  id serial primary key,
  user_id uuid references auth.users on delete set null,
  status text default 'pending', -- pending | confirmed | shipped | delivered | cancelled
  total_lkr numeric not null,
  total_usd numeric,
  shipping_address jsonb,
  payment_method text,
  notes text,
  created_at timestamptz default now()
);

-- ORDER ITEMS
create table order_items (
  id serial primary key,
  order_id int references orders(id) on delete cascade,
  product_id int references products(id),
  quantity int not null,
  price_lkr numeric not null
);

-- REVIEWS
create table reviews (
  id serial primary key,
  product_id int references products(id) on delete cascade,
  user_id uuid references auth.users on delete cascade,
  rating int check (rating between 1 and 5),
  comment text,
  created_at timestamptz default now()
);

-- BANNERS (for home page hero)
create table banners (
  id serial primary key,
  title text,
  subtitle text,
  image_url text,
  link text,
  is_active boolean default true,
  sort_order int default 0
);

-- SERVICE REQUESTS (repair, CCTV, POS)
create table service_requests (
  id serial primary key,
  user_id uuid references auth.users on delete set null,
  service_type text, -- 'repair' | 'cctv' | 'pos' | 'network'
  name text,
  phone text,
  email text,
  description text,
  status text default 'pending',
  created_at timestamptz default now()
);

-- NEWSLETTER
create table newsletter (
  id serial primary key,
  email text unique not null,
  subscribed_at timestamptz default now()
);

-- RLS Policies (basic examples)
alter table profiles enable row level security;
alter table cart_items enable row level security;
alter table wishlist enable row level security;
alter table orders enable row level security;
alter table reviews enable row level security;

-- Users can only see/edit their own data
create policy "Users can manage own profile"
  on profiles for all using (auth.uid() = id);

create policy "Users can manage own cart"
  on cart_items for all using (auth.uid() = user_id);

create policy "Users can manage own wishlist"
  on wishlist for all using (auth.uid() = user_id);

create policy "Users can view own orders"
  on orders for select using (auth.uid() = user_id);

-- Products are public
create policy "Products are publicly visible"
  on products for select using (true);

create policy "Categories are publicly visible"
  on categories for select using (true);
```

---

## Folder Structure

```
nex-computers/
├── public/
│   └── logo.png
├── src/
│   ├── assets/
│   │   └── images/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── MegaMenu.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   └── MobileMenu.jsx
│   │   ├── home/
│   │   │   ├── HeroSection.jsx        ← 3D animated landing
│   │   │   ├── FeaturedProducts.jsx
│   │   │   ├── CategoryGrid.jsx
│   │   │   ├── BannerSlider.jsx
│   │   │   ├── SpecialOffers.jsx
│   │   │   ├── ServiceSection.jsx
│   │   │   ├── BrandsSection.jsx
│   │   │   └── NewsletterSection.jsx
│   │   ├── product/
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductGrid.jsx
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── ProductSpecs.jsx
│   │   │   ├── ProductImages.jsx
│   │   │   ├── ProductReviews.jsx
│   │   │   └── RelatedProducts.jsx
│   │   ├── cart/
│   │   │   ├── CartDrawer.jsx
│   │   │   ├── CartItem.jsx
│   │   │   └── CartSummary.jsx
│   │   ├── auth/
│   │   │   ├── LoginModal.jsx
│   │   │   ├── RegisterModal.jsx
│   │   │   └── AuthGuard.jsx
│   │   ├── search/
│   │   │   ├── SearchBar.jsx
│   │   │   └── SearchResults.jsx
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── Badge.jsx
│   │       ├── Spinner.jsx
│   │       ├── Modal.jsx
│   │       └── RatingStars.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Shop.jsx
│   │   ├── Category.jsx
│   │   ├── ProductPage.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── OrderSuccess.jsx
│   │   ├── OrderHistory.jsx
│   │   ├── Wishlist.jsx
│   │   ├── Profile.jsx
│   │   ├── Services.jsx
│   │   ├── Contact.jsx
│   │   ├── About.jsx
│   │   ├── NotFound.jsx
│   │   └── admin/
│   │       ├── AdminDashboard.jsx
│   │       ├── AdminProducts.jsx
│   │       ├── AdminOrders.jsx
│   │       └── AdminCategories.jsx
│   ├── store/
│   │   ├── useCartStore.js       ← Zustand
│   │   ├── useAuthStore.js
│   │   ├── useWishlistStore.js
│   │   └── useCurrencyStore.js
│   ├── hooks/
│   │   ├── useProducts.js
│   │   ├── useCart.js
│   │   ├── useAuth.js
│   │   └── useScroll.js
│   ├── lib/
│   │   └── supabase.js
│   ├── utils/
│   │   ├── formatPrice.js
│   │   └── slugify.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── .env.example
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## Features Specification

### 🏠 Landing Page (Premium 3D)
- **3D Animated Hero** — floating 3D computer model or particle field using Three.js / `@react-three/fiber`
- **Scroll-triggered animations** — sections fade, slide, rotate in using Framer Motion with `useScroll` + `useTransform`
- **Parallax layers** — background depth effect as user scrolls
- **Glowing UI elements** — neon-glow borders, pulsing CTA buttons
- **Animated stats counter** — total products, customers served, brands available
- **3D product card hover** — tilt effect with `react-tilt` or CSS 3D transforms

### 🛍️ E-Commerce Core
- Product listing with filters (category, brand, price range, in-stock)
- Product detail page with image gallery, specs table, reviews
- Add to cart / wishlist
- Cart drawer (slide-in from right)
- Multi-currency display (LKR / USD toggle)
- Quantity controls, remove items
- Checkout flow with address input and order notes
- Order confirmation page
- Order history (authenticated users)

### 🔐 Authentication
- Email/password sign up & login via Supabase Auth
- Google OAuth sign-in
- User profile page (name, phone, address, avatar)
- Auth state persisted with Zustand

### 🗂️ Product Categories (matching nexlanka.com)
- **Laptops** — Acer, Apple, Asus, Dell, HP, Lenovo, MSI, Samsung, Used Laptops, Gaming Laptops
- **Desktop PC** — Office PCs (Assembled, Dell, Lenovo), Gaming Builds, Used PCs
- **Components** — Processors (Intel/AMD), Motherboards, RAM, SSD, HDD, VGA Cards, PSU, Cases, CPU Coolers, Monitors
- **Accessories** — Keyboards, Mice, Headphones, Speakers, Webcam, UPS, Printers, Pen Drives, etc.
- **Mobile** — Smartphones & mobile accessories
- **Software** — Operating systems, antivirus, office software
- **POS System** — Barcode scanners/printers, cash drawers, POS computers
- **Network & CCTV** — Routers, switches, cameras, DVRs
- **Used Items** — Refurbished products across all categories

### 🔧 Services Section
- PC/Laptop Repair request form
- Data Recovery inquiry
- CCTV Installation request
- POS System installation
- Networking setup
- Service request submitted to Supabase `service_requests` table

### 🔍 Search
- Live search bar in navbar
- Debounced full-text search across product names/descriptions
- Dropdown results with image, price, category

### 🌐 Navigation — Mega Menu
- Desktop: Full mega menu dropdown with category icons and brand links
- Mobile: Slide-in drawer with accordion nested categories
- Sticky navbar with scroll-aware transparency

### ⭐ Reviews & Ratings
- Star rating component
- Leave a review (authenticated users only)
- Average rating displayed on product card and detail page

### 💌 Newsletter
- Email subscription stored in Supabase `newsletter` table
- Toast notification on subscribe

### 👤 Admin Panel (Protected Route)
- Product management (add/edit/delete)
- Order management (view, update status)
- Category management
- Service request management
- Banner/slider management

---

## Pages & Components

### `HeroSection.jsx` — 3D Scroll Animation Blueprint

```jsx
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Float, Sparkles } from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden bg-nex-dark">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} color="#3b82f6" />
          <Sparkles count={200} scale={10} size={1.5} color="#60a5fa" />
          <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            {/* 3D Box as placeholder for computer model */}
            <mesh>
              <boxGeometry args={[2, 1.2, 0.1]} />
              <meshStandardMaterial color="#1e293b" emissive="#3b82f6" emissiveIntensity={0.3} />
            </mesh>
          </Float>
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} />
        </Canvas>
      </div>

      {/* Overlay Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4"
      >
        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-display font-bold text-white"
        >
          NEX <span className="text-nex-accent glow-text">COMPUTERS</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mt-4 text-xl text-nex-muted max-w-xl"
        >
          Kurunegala's Premier IT Solutions — Custom PCs, Gaming Rigs, Laptops & More
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="mt-8 flex gap-4"
        >
          <button className="px-8 py-3 bg-nex-accent text-white rounded-full font-semibold animate-glow-pulse hover:scale-105 transition-transform">
            Shop Now
          </button>
          <button className="px-8 py-3 border border-nex-accent text-nex-accent rounded-full font-semibold hover:bg-nex-accent hover:text-white transition-all">
            Our Services
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="w-6 h-10 border-2 border-nex-accent rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-nex-accent rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
```

### Scroll-Triggered Section Template

```jsx
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

export function AnimatedSection({ children, className }) {
  const [ref, inView] = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

---

## 3D Scroll Animations

### Section-by-Section Animation Plan

| Section | Animation Type | Library |
|---|---|---|
| Hero | Floating 3D canvas + parallax | Three.js + Framer Motion |
| Category Grid | Staggered card entrance | Framer Motion |
| Featured Products | Horizontal slide in | Framer Motion |
| Special Offers | Scale + glow pulse | Framer Motion + CSS |
| Brands | Infinite scroll marquee | CSS animation |
| Services | Flip cards on hover | CSS 3D perspective |
| Stats Counter | Count-up animation | Custom hook |
| Newsletter | Slide up fade in | Framer Motion |

### 3D Product Card Tilt Effect (CSS)
```css
.product-card {
  transform-style: preserve-3d;
  transition: transform 0.3s ease;
}
.product-card:hover {
  transform: perspective(800px) rotateY(-5deg) rotateX(5deg) scale(1.03);
  box-shadow: 0 20px 60px rgba(59, 130, 246, 0.3);
}
```

---

## Environment Variables

Create `.env` in project root:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

Create `.env.example`:
```env
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

Add `.env` to `.gitignore`.

---

## AI Prompt

> ✅ **Copy the prompt below and paste it into Claude, ChatGPT, Cursor AI, or GitHub Copilot to generate the full application.**

---

```
You are an expert full-stack React developer. Build a complete, production-ready e-commerce web application for "Nex Computers" — an IT shop in Kurunegala, Sri Lanka.

=== TECH STACK ===
- Frontend: React 18 + Vite
- CSS: Tailwind CSS (dark theme: deep navy/jet black with electric blue accents)
- Components: Lucide React for icons
- Animations: Framer Motion + Three.js (@react-three/fiber, @react-three/drei)
- Routing: React Router DOM v6
- State: Zustand
- Backend: Supabase (auth, database, storage) — no custom backend
- Notifications: react-hot-toast
- Slider: Swiper.js

=== DESIGN SYSTEM ===
Dark futuristic theme. Colors:
  - Background: #020617 (jet black)
  - Primary: #0f172a (deep navy)
  - Accent: #3b82f6 (electric blue)
  - Card bg: #1e293b
  - Text: #e2e8f0
  - Muted: #94a3b8
  - Sale: #ef4444

Fonts: "Orbitron" for headings (futuristic), "Inter" for body.
Glow effects on buttons, borders, and product cards using box-shadow with blue color.

=== LANDING PAGE (HOME) — MUST HAVE PREMIUM 3D ANIMATIONS ===

1. HERO SECTION:
   - Full-viewport 3D canvas background using @react-three/fiber
   - Floating 3D geometric shapes (icosahedron or box geometry) with blue emissive material
   - Sparkles particle field (@react-three/drei Sparkles component)
   - Auto-rotating camera with OrbitControls (zoom disabled)
   - Foreground text: "NEX COMPUTERS" with "COMPUTERS" in glowing blue
   - Subtitle: "Kurunegala's Premier IT Solutions"
   - Two CTA buttons: "Shop Now" (solid blue, glow-pulse animation) and "Our Services" (outlined)
   - Framer Motion: text slides up on load, parallax scroll-out effect (useScroll + useTransform)
   - Scroll indicator (animated bouncing dot in a pill)

2. ANIMATED STATS BAR:
   - Dark card strip with 4 stats: "500+ Products", "10,000+ Customers", "30+ Brands", "5★ Service"
   - Count-up number animation on scroll into view (react-intersection-observer)
   - Each stat has a Lucide icon (Package, Users, Award, Star)

3. CATEGORY GRID:
   - 3x3 grid of category cards with icon + name
   - Categories: Laptops, Desktop PC, Components, Accessories, Mobile, Software, POS System, Network & CCTV, Used Items
   - On scroll: staggered entrance animation (each card delays 0.1s)
   - Hover: 3D tilt + blue glow border

4. FEATURED PRODUCTS:
   - "Featured Products" heading with animated underline
   - Horizontal scrollable Swiper carousel
   - Product cards: image, name, price in LKR, discount badge, "Add to Cart" button
   - Scroll trigger: cards slide in from bottom

5. SPECIAL OFFERS BANNER:
   - Full-width dark banner with countdown timer (static UI, count down from 24h)
   - Bold "SPECIAL OFFERS" text with animated gradient
   - Background: subtle animated gradient or noise texture

6. BRANDS MARQUEE:
   - Infinite auto-scrolling horizontal marquee of brand logos/names
   - Brands: Intel, AMD, Asus, MSI, Gigabyte, Corsair, Kingston, Western Digital, Logitech, Razer, Dell, HP, Lenovo, Acer, Samsung, Seagate
   - CSS animation (keyframes), pause on hover

7. SERVICES SECTION:
   - 4 service cards with flip animation on hover (CSS 3D transform)
   - Front: icon + service name
   - Back: short description + "Request Service" button
   - Services: PC/Laptop Repair, Data Recovery, CCTV Installation, POS System Setup

8. NEWSLETTER SECTION:
   - Dark card with email input + subscribe button
   - Framer Motion: slide up from bottom on scroll
   - On submit: save to Supabase newsletter table, show toast

9. FOOTER:
   - 4-column layout: Logo+tagline, Quick Links, Categories, Contact info
   - Contact: Phone (+94 77 342 1388, +94 71 815 5475), Email (info@nexlanka.com), Address (2nd Floor, New Shopping Complex, Kurunegala, Sri Lanka)
   - Social media icons (Facebook, Instagram, WhatsApp) using Lucide
   - Copyright 2025 Nex Computers

=== NAVBAR ===
- Logo (left) + centered nav links + right: Search, Currency toggle (LKR/USD), Wishlist icon, Cart icon (badge), Login/Avatar
- On scroll: background transitions from transparent to dark with backdrop blur
- MEGA MENU on hover for main categories (Desktop: full dropdown with subcategories and brand list)
- MOBILE: hamburger → slide-in drawer with accordion nested categories
- Sticky, z-50

Main nav items:
  - Home
  - Laptops (mega: Asus, Acer, Apple, Dell, HP, Lenovo, MSI, Samsung, Gaming Laptops, Used Laptops)
  - Desktop PC (mega: Office PC, Gaming Builds, Used PC)
  - Components (mega: CPU, Motherboard, RAM, SSD, HDD, VGA, PSU, Case, Cooler, Monitor)
  - Accessories
  - Mobile
  - Software
  - POS System
  - Network & CCTV
  - Used Items

=== SHOP PAGE ===
- Left sidebar: filter by Category (checkbox tree), Brand (checkboxes), Price Range (range slider), In Stock toggle
- Main area: product grid (3 columns desktop, 2 tablet, 1 mobile)
- Sort dropdown: Featured, Price Low-High, Price High-Low, Newest
- Pagination or infinite scroll
- Loading skeleton cards

=== PRODUCT DETAIL PAGE ===
- Image gallery with thumbnails (Swiper)
- Product name, brand, price (LKR + USD), stock status, warranty info
- Quantity selector + Add to Cart + Add to Wishlist
- Tabs: Description | Specifications | Reviews
- Specs in a clean table format (CPU, RAM, Storage, etc.)
- Related products section

=== CART ===
- Slide-in drawer (right side) using Framer Motion (x: "100%" → 0)
- Cart items list with quantity controls + remove
- Subtotal + Checkout button
- Full cart page at /cart

=== CHECKOUT ===
- Step 1: Shipping address form
- Step 2: Payment method (Cash on Delivery / Bank Transfer)
- Step 3: Order review + Place Order
- On order submit: insert to Supabase orders + order_items tables

=== AUTHENTICATION ===
- Modal (not separate page)
- Tabs: Login | Register
- Email/password via Supabase Auth
- Profile page: update name, phone, address, avatar upload (Supabase Storage)

=== SERVICES PAGE (/services) ===
- Hero banner for services
- 4 service cards with full description
- Service request form → saves to Supabase service_requests table

=== SUPABASE INTEGRATION ===
Use these environment variables (already set in .env):
  VITE_SUPABASE_URL
  VITE_SUPABASE_ANON_KEY

All data fetching via Supabase JS client. Use custom hooks:
  - useProducts(filters) → fetch from products table with filters
  - useCart() → cart_items for current user
  - useAuth() → user session from Supabase Auth
  - useWishlist() → wishlist table

=== STATE MANAGEMENT (Zustand) ===
- useCartStore: items[], addItem, removeItem, updateQty, clearCart
- useAuthStore: user, session, signIn, signUp, signOut
- useWishlistStore: items[], toggleItem
- useCurrencyStore: currency ('LKR'|'USD'), rate (exchange rate), toggle

=== ROUTING (React Router v6) ===
/ → Home
/shop → Shop
/category/:slug → Category page
/product/:slug → Product detail
/cart → Cart page
/checkout → Checkout
/order-success → Order confirmation
/orders → Order history (protected)
/wishlist → Wishlist (protected)
/profile → User profile (protected)
/services → Services page
/about → About page
/contact → Contact page
/admin → Admin dashboard (admin role only)

=== RESPONSIVE DESIGN ===
- Mobile-first with Tailwind breakpoints
- Mobile: single column, hamburger menu, bottom cart bar
- Tablet: 2-column grid
- Desktop: full layout with sidebar and mega menu

=== PERFORMANCE ===
- Lazy load images (loading="lazy")
- React.lazy() for route-level code splitting
- Suspense with loading spinner
- Debounced search (300ms)

=== ADDITIONAL DETAILS ===
- Currency: LKR (Rs.) default, toggle to USD. Show both on product pages.
- Color scheme for badges: "Sale" red, "New" green, "Used" amber, "Gaming" purple
- Phone numbers formatted: +94 77 342 1388 and +94 71 815 5475
- WhatsApp button floating at bottom-right
- Google Maps embed on contact page (Kurunegala, Sri Lanka location)

Build all components completely with real Tailwind classes, real Supabase queries, real Framer Motion animations, and real Three.js 3D canvas. Do not use placeholder code. Start with the file structure, then build each file completely.
```

---

## Quick Start After Cloning

```bash
# 1. Install dependencies
npm install

# 2. Set up .env
cp .env.example .env
# Fill in your Supabase URL and ANON KEY

# 3. Run Supabase SQL schema (copy from Database Schema section above)

# 4. Start dev server
npm run dev

# 5. Open http://localhost:5173
```

---

## Contact Info (for Footer/About)

| Field | Value |
|---|---|
| Shop Name | Nex Computers |
| Address | 2nd Floor, New Shopping Complex, Kurunegala, Sri Lanka |
| Phone 1 | +94 77 342 1388 |
| Phone 2 | +94 71 815 5475 |
| Email | info@nexlanka.com |
| Website | nexlanka.com |
| Hours | Open Now (In-store pickup available) |

---

*Generated for Nex Computers — Kurunegala's Premier IT Solution Provider*
