# Lumo — React + Redux E-Commerce App

A small but complete e-commerce front end built with **React (Vite)**, **Redux Toolkit**, **React Router**, and **Material UI**. It demonstrates authentication, product browsing with filtering and pagination, a Redux-powered cart, and a checkout flow — using the free [DummyJSON](https://dummyjson.com) API.

---

## Features

| Step | Feature | Where |
|------|---------|-------|
| 1 | Modern React app scaffolded with Vite | project root |
| 2 | Redux Toolkit store + async middleware (thunks) | `src/app/store.js`, `src/features/**/*Slice.js` |
| 3 | JWT authentication via `POST /auth/login`, token stored in `localStorage`, full error handling | `src/features/auth/authSlice.js`, `src/pages/LoginPage.jsx` |
| 4 | Home page with products, category filter, and pagination | `src/pages/HomePage.jsx`, `src/features/products/productsSlice.js` |
| 5 | Add-to-cart with a live count badge in the navbar | `src/features/cart/cartSlice.js`, `src/components/Navbar.jsx` |
| 6 | Checkout page with itemized list, quantity controls, and totals | `src/pages/CheckoutPage.jsx` |

Bonus: protected routes, cart persistence across refreshes, loading skeletons, and a custom MUI theme.

---

## Tech Stack

- **Vite** — build tool / dev server (the current recommended way to start a React app)
- **React 18**
- **Redux Toolkit** + **React-Redux** — state management; `createAsyncThunk` handles async API calls (thunk middleware is included by default)
- **React Router v6** — routing and route guards
- **Material UI (MUI)** — component library
- **Axios** — HTTP client with an interceptor that attaches the JWT to every request

---

## Getting Started

Requires **Node.js 18+**.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (opens http://localhost:3000)
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build
npm run preview
```

### Demo credentials

Use any user from [dummyjson.com/users](https://dummyjson.com/users). For convenience:

```
username: emilys
password: emilyspass
```

The login screen has a one-click link that fills these in.

---

## Project Structure

```
src/
├── api/
│   └── client.js          # Axios instance + JWT interceptor
├── app/
│   └── store.js           # Redux store configuration
├── features/
│   ├── auth/authSlice.js          # login thunk, token persistence, logout
│   ├── products/productsSlice.js  # product + category fetching, pagination state
│   └── cart/cartSlice.js          # cart reducers + memoized selectors
├── components/
│   ├── Navbar.jsx         # brand, cart badge, user menu
│   ├── ProductCard.jsx    # single product tile with "Add to cart"
│   └── ProtectedRoute.jsx # redirects unauthenticated users to /login
├── pages/
│   ├── LoginPage.jsx
│   ├── HomePage.jsx
│   └── CheckoutPage.jsx
├── theme.js               # custom MUI theme
├── App.jsx                # routes + layout
└── main.jsx               # providers (Redux, Router, MUI)
```

---

## How State Management Works

- **`auth`** — holds `user`, `token`, request `status`, and `error`. The `login` thunk calls the DummyJSON auth endpoint; on success the JWT is written to `localStorage` and rehydrated on app start.
- **`products`** — holds the current page of products, total count, the selected `category`, the category list, and request status. Changing category or page triggers a re-fetch.
- **`cart`** — an array of line items with quantities. Memoized selectors (`createSelector`) derive the cart count and total so the navbar badge and checkout totals stay in sync. The cart is mirrored to `localStorage`.

---

## Step 7 — Push to a Git Repository

```bash
# from the project root
git init
git add .
git commit -m "Initial commit: React + Redux e-commerce app"

# create an empty repo on GitHub/GitLab first, then:
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Then share the repository URL for review.

---

## Notes

- DummyJSON is a mock API: cart "orders" are not persisted server-side, so "Place order" simply confirms and clears the local cart.
- The auth token is stored in `localStorage` for simplicity, as the assignment specifies. For production, an httpOnly cookie is generally preferred to mitigate XSS risk.
"# react-redux-ecommerce" 
