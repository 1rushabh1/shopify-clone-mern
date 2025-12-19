# Shopify Clone - MERN Fullstack (Scaffold)

## What's included
- Backend: Express + Mongoose, JWT auth, product CRUD, orders, Stripe payment intent integration, seed script.
- Frontend: React (Vite) + Redux Toolkit, basic pages (Home, Product, Cart, Checkout), Stripe elements integration stub.

## How to run

### Backend
1. cd backend
2. copy `.env.example` to `.env` and fill MONGO_URI, JWT_SECRET, STRIPE_SECRET_KEY
3. npm install
4. npm run seed   # optional to create admin and sample products
5. npm run dev

### Frontend
1. cd frontend
2. copy `.env.example` to `.env` and set VITE_API_URL and VITE_STRIPE_PUBKEY
3. npm install
4. npm run dev

## Notes
- This scaffold is ready to extend. Add Cloudinary or S3 for image uploads.
- Secure JWT_SECRET and Stripe keys in production.
- Server computes prices and payment amounts; frontend should never be trusted for pricing.
