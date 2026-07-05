# Paradise Nursery 🌿

Paradise Nursery is a dynamic, single-page e-commerce React application for an online
houseplant shop. Users can browse plants across multiple categories, view details
(thumbnail, name, description, price), add plants to a shopping cart, and manage
cart items — adjusting quantities, removing items, and viewing the total cost.

## Features

- **Landing page** with a background image, company name, and a "Get Started" button.
- **About Us** page describing the company.
- **Product listing page** with plants grouped into 3 categories (6+ plants each),
  a navigation bar (Home / Plants / Cart), and a live cart-count icon.
- **Add to Cart** functionality — button disables once a plant is added.
- **Shopping cart page** showing:
  - Total cart amount
  - Per-item subtotal
  - Thumbnail, name, and unit price for each item
  - Quantity increment/decrement controls
  - Delete button per item
  - "Coming Soon" checkout button
  - "Continue Shopping" button back to the product listing

## Tech Stack

- **React** (Vite)
- **Redux Toolkit** + **React-Redux** — global cart state management
- **CSS3** — custom styling, no external UI framework

## Project Structure

```
paradise-nursery/
├── src/
│   ├── App.jsx          # Landing page & view routing
│   ├── App.css          # Landing page styles (background image)
│   ├── AboutUs.jsx      # About Us page
│   ├── AboutUs.css
│   ├── ProductList.jsx  # Plant catalog, categories, navbar, add-to-cart
│   ├── ProductList.css
│   ├── CartItem.jsx     # Shopping cart page
│   ├── CartItem.css
│   ├── CartSlice.jsx    # Redux Toolkit slice for the cart
│   ├── store.js         # Redux store configuration
│   └── main.jsx         # App entry point
├── package.json
└── README.md
```

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal (default: `http://localhost:5173`).

## Author

Chandan Tiwari — final-year B.Tech CSE student, MERN stack developer.
