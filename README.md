# VELTRIX — Luxury Automobiles

> **The art of automotive excellence.** A curated luxury automotive showcase and reservation experience built with React & Vite.

---

## Overview

**VELTRIX** is an editorial-grade luxury car showroom web application designed for collectors, driving purists, and enthusiasts. Featuring a warm alabaster, obsidian, and champagne-gold aesthetic paired with `Playfair Display` and `DM Sans` typography, it delivers a bespoke digital salon experience from discovery to reservation.

---

## Key Features

- **Interactive Flagship Hero Showcase** — Auto-rotating and user-selectable hero slides with a glassmorphic vehicle spotlight card displaying engine, horsepower, 0–100 km/h sprint, and valuation.
- **Curated Collection & Smart Filtering** — Browse 9 iconic luxury and performance automobiles across Porsche, Mercedes-AMG, BMW M, Audi Sport, Lamborghini, Land Rover, Ferrari, Aston Martin, and Rolls-Royce. Filter by marque, body style (`Coupe`, `Supercar`, `SUV`), search query, or sort by price and model year.
- **Detailed Vehicle Dossiers** — Dedicated specification pages with engine architecture, performance metrics, availability status, and related vehicle recommendations.
- **Wishlist & Reservation Cart** — Persistent wishlist and reservation cart with quantity controls, quick-reserve hover actions, and live header count badges.
- **Glassmorphic Navigation & Toast Feedback** — Sticky backdrop-blurred header with inline search, mobile drawer, and sleek non-intrusive toast notifications.
- **Client Portal (Demo Auth)** — Clean Sign In and Create Account flows backed by React Context.

---

## Tech Stack

- **Frontend:** React 18, React Router v6
- **Build Tool:** Vite 5
- **Styling:** Custom CSS with CSS Variables, Flexbox/Grid, Glassmorphism, and Fluid Typography (`Playfair Display` & `DM Sans`)
- **State Management:** React Context API (`AuthContext`, `CartContext`, `WishlistContext`, `ToastContext`)

---

## Getting Started

### Prerequisites

- Node.js `>= 18`
- npm

### Installation & Local Development

```bash
# Clone the repository
git clone https://github.com/shubhkaur1508-ux/VELTRIX.git
cd VELTRIX

# Install dependencies
npm install

# Start the development server
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

---

## Project Structure

```text
src/
├── components/
│   ├── CarCard.jsx / .css         # Vehicle card with quick-reserve & wishlist toggle
│   ├── FeaturedCars.jsx / .css    # Home page featured collection grid
│   ├── Footer.jsx / .css          # Multi-column luxury showroom footer
│   ├── HeroSection.jsx / .css     # Interactive flagship showcase & spotlight card
│   └── Navbar.jsx / .css          # Glassmorphic sticky navigation & search
├── context/
│   ├── AuthContext.jsx            # Demo client authentication state
│   ├── CartContext.jsx            # Reservation cart state
│   ├── ToastContext.jsx           # Luxury toast notification system
│   └── WishlistContext.jsx        # Saved vehicles state
├── data/
│   └── cars.js                    # Curated luxury automobile catalog & specs
├── pages/
│   ├── CarDetails.jsx / .css      # Vehicle dossier & related cars
│   ├── Cars.jsx / .css            # Collection catalog with search, filters & sort
│   ├── Cart.jsx / .css            # Reservation cart & summary
│   ├── Home.jsx / .css            # Landing experience, marques strip & pillars
│   ├── Login.jsx / Signup.jsx     # Client portal authentication pages
│   └── Wishlist.jsx               # Saved automobiles view
├── App.jsx
├── index.css                      # Design tokens & global styles
└── main.jsx
```

---

## License

This project is created for educational and portfolio purposes.
