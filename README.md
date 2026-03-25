# Shanulanka Tours — Next.js Website

A professional Sri Lanka travel company website built with **Next.js 14**, **React**, and **Tailwind CSS**.

## 🌿 Features

- **Homepage** — Hero with Wilpattu imagery, features, tour listings, testimonials, CTA
- **Wilpattu Tours** — Listing page + individual tour detail pages (1, 2, 3 day safaris)
- **Round Tours** — Listing page + individual detail pages (4, 5, 7, 10 day tours)
- **About Page** — Company story, team, values, stats
- **Gallery Page** — Responsive masonry photo grid
- **Contact Page** — Inquiry form with tour selector + WhatsApp CTA
- **Responsive Navbar** — With dropdowns, mobile menu, scroll-aware styling
- **Footer** — Full links, social icons, contact info
- **WhatsApp floating button** — Animated, links directly to WhatsApp chat
- **404 Page** — Custom branded not-found page

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
shanulanka-tours/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Homepage
│   │   ├── layout.tsx            # Root layout (Navbar + Footer)
│   │   ├── globals.css           # Global styles + Tailwind
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── gallery/page.tsx
│   │   ├── not-found.tsx
│   │   └── tours/
│   │       ├── wilpattu/
│   │       │   ├── page.tsx      # Wilpattu listing
│   │       │   └── [slug]/page.tsx  # Tour detail
│   │       └── round-tours/
│   │           ├── page.tsx      # Round tours listing
│   │           └── [slug]/page.tsx  # Tour detail
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── TourCard.tsx
│   │   └── WhatsAppButton.tsx
│   └── data/
│       └── tours.ts              # All tour data (edit here to add tours)
├── tailwind.config.js
├── next.config.js
└── package.json
```

## ✏️ Customization

### Update Contact Info
Search for `+94 77 123 4567` and `info@shanulankatours.com` across the project and replace with real details.

### Add / Edit Tours
Edit `src/data/tours.ts` to add new tours or modify existing ones.

### Change WhatsApp Number
Update the phone number in `src/components/WhatsAppButton.tsx` and across contact links.

### Replace Images
Currently uses Unsplash images. Replace URLs in `src/data/tours.ts` and page files with your own hosted images.

## 🎨 Design

- **Primary colour:** `#0d1f0d` (deep forest green)
- **Accent colour:** `#c9902a` (warm gold)
- **Background:** `#f5f0e8` (warm cream)
- **Fonts:** Playfair Display (headings) + Lato (body) via Google Fonts

## 📦 Dependencies

- `next` 14
- `react` 18
- `tailwindcss` 3
- `lucide-react` (icons)
