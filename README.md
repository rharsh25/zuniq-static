# Zuniq

Electrical goods e-commerce site — catalog, cart, and checkout for switches, sockets, wiring accessories, MCBs, and bells/alarms.

## Stack

- **Next.js 16** (App Router, TypeScript) + Tailwind CSS
- **MongoDB** via Mongoose (`src/lib/db.ts`, `src/lib/models/`)
- Client-side cart persisted to `localStorage` (`src/context/CartContext.tsx`)
- Admin auth: signed session cookie (`src/lib/adminAuth.ts`) checked in `src/middleware.ts`

## Getting Started

1. Make sure MongoDB is running locally (or set `MONGODB_URI` in `.env.local` to a remote instance, e.g. MongoDB Atlas).
2. Copy `.env.example` to `.env.local` if it doesn't already exist and fill in values — including `ADMIN_SESSION_SECRET` (generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`) and `ADMIN_EMAIL`/`ADMIN_PASSWORD` for the admin seed.
3. Seed the catalog and admin account:

   ```bash
   npm run seed
   npm run seed:admin
   ```

4. Start the dev server:

   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000).

## Project Structure

- `src/app/` — pages: home, `/products`, `/products/[slug]`, `/cart`, `/checkout`, `/order-confirmation/[id]`, `/dealer-signup`, `/admin/*`
- `src/app/api/` — `products`, `orders`, `dealer-applications`, `admin/login`, `admin/logout`, `admin/products`, `admin/dealers`, `admin/upload`
- `src/lib/models/` — Mongoose schemas (`Product`, `Order`, `DealerApplication`, `Dealer`, `Admin`)
- `src/components/` — `Header`, `Footer`, `ProductCard`, `AddToCartBox`, `ZuniqLogo`
- `src/components/admin/` — `AdminNav`, `LogoutButton`, `StatusSelect` (generic, used for both application and dealer status), `ProductForm` (shared by add/edit product pages)
- `scripts/seed.ts` — product catalog seed data (edit this to add/change products)
- `scripts/seed-admin.ts` — creates/updates one admin account from `ADMIN_EMAIL`/`ADMIN_PASSWORD`
- `public/products/` — product image assets (admin image uploads are also saved here)
- `public/hero/` — hero banner photos used by `PageHero` on each page

## Admin

All `/admin/*` pages and mutating `/api/admin/*` / `/api/dealer-applications/[id]` requests require the signed session cookie set by `/admin/login`. Re-run `npm run seed:admin` any time to change the admin password.

- `/admin/products` — list all products; **Add Product** and **Edit** (name, category, description, price, MRP, stock, image upload, specs)
- `/admin/dealers` — list dealers, manually **Add Dealer**, toggle active/inactive
- `/admin/dealer-applications` — view dealer sign-up submissions; setting status to **approved** automatically creates/updates the matching record in `/admin/dealers`

The public forms (`/dealer-signup` → `POST /api/dealer-applications`, product images referenced by shoppers) are intentionally left open — only admin mutation endpoints require the session.

## Not Yet Implemented

- Payment gateway (Razorpay/Stripe) — checkout currently places orders as `pending` without taking payment
- Admin view for orders
- Deleting products/dealers from the admin panel (only create/edit exist so far)
- Customer accounts / login
- Image uploads are saved to the local filesystem (`public/products/`) — fine for local/single-server hosting, but won't persist on most serverless platforms (e.g. Vercel). Swap in S3/Cloudinary-style storage before deploying there.
