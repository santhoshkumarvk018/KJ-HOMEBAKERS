# KJ Homebakers eCommerce System - Setup Guide

Welcome to the full-stack bakery eCommerce platform. This project is built using a modern MERN stack with a Stripe integration.

## Architecture

- **Frontend**: React, Vite, Tailwind CSS, Zustand (for state management), React Router.
- **Backend**: Node.js, Express, MongoDB (Mongoose), Stripe, JWT Authentication.
- **Payments**: Stripe Checkout and Webhooks for asynchronous order fulfillment.

---

## 🚀 Beginner-Friendly Setup Guide

### 1. Prerequisites
- [Node.js](https://nodejs.org/en) installed on your machine.
- [MongoDB](https://www.mongodb.com/) installed and running locally, or a MongoDB Atlas URI.
- A [Stripe Account](https://stripe.com/) to process payments.

### 2. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd "d:\PROJECTS\KJ HOMEBAKERS\backend"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` file. Rename `.env.example` to `.env` and fill in the details:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/bakery
   JWT_SECRET=supersecretjwtkey123
   STRIPE_SECRET_KEY=sk_test_... # Get this from Stripe Dashboard
   STRIPE_WEBHOOK_SECRET=whsec_... # Get this from Stripe CLI or Dashboard
   FRONTEND_URL=http://localhost:5173
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

### 3. Frontend Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd "d:\PROJECTS\KJ HOMEBAKERS\frontend"
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your `.env` file. Rename `.env.example` to `.env`:
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:5173` in your browser.

---

## 💳 Stripe Webhook Setup (Local Testing)
To fully test payments and the webhook, you need the Stripe CLI.
1. Download and install [Stripe CLI](https://stripe.com/docs/stripe-cli).
2. Log in to Stripe:
   ```bash
   stripe login
   ```
3. Forward webhook events to your local backend:
   ```bash
   stripe listen --forward-to localhost:5000/api/payment/webhook
   ```
4. The CLI will output a webhook secret (`whsec_...`). Copy this and paste it into your backend `.env` file as `STRIPE_WEBHOOK_SECRET`.
5. Restart your backend server.

---

## 📦 Deployment Guide

### Deploying the Backend to Render
1. Push your repository to GitHub.
2. Go to [Render](https://render.com/), click "New" -> "Web Service".
3. Connect your GitHub repository.
4. Set the Root Directory to `backend`.
5. Build command: `npm install`
6. Start command: `npm start`
7. Add your Environment Variables (`MONGO_URI`, `STRIPE_SECRET_KEY`, etc.).
8. Deploy!

### Deploying the Frontend to Vercel
1. Go to [Vercel](https://vercel.com/) and click "Add New" -> "Project".
2. Import your GitHub repository.
3. Edit the "Root Directory" and set it to `frontend`.
4. Framework Preset should auto-detect "Vite".
5. Add your Environment Variables (`VITE_API_URL` pointing to your Render backend URL).
6. Deploy!

## 🧠 Step-by-Step Explanation

1. **Database Models**: We designed schemas for `User`, `Product`, and `Order`. The `Order` schema keeps track of the `paymentStatus` and `stripeSessionId`.
2. **Frontend Cart**: Using `zustand`, the user can add bakery items to a global cart store that persists across routes.
3. **Checkout Flow**: 
   - When a user clicks "Checkout", the frontend sends the cart items to the backend `create-checkout-session` endpoint.
   - The backend creates an `Order` in the database with status `pending`.
   - The backend creates a Stripe Checkout session, passing the `Order ID` as `metadata`.
   - The frontend redirects the user to the Stripe-hosted checkout page.
4. **Webhook Processing**:
   - Once the user pays, Stripe sends an event (`checkout.session.completed`) to the `/api/payment/webhook` endpoint.
   - The backend verifies the signature using `STRIPE_WEBHOOK_SECRET`.
   - If verified, the backend extracts the `Order ID` from the metadata and marks the order as `paid`.

Enjoy your new bakery eCommerce system! 🥐
