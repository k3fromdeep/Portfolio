# Monolith Zero - SaaS Starter Kit

The ultimate foundation for your next big idea. Built with speed, scale, and simplicity in mind.

## 🚀 Stack

-   **Framework**: Next.js 15 (App Router)
-   **Language**: TypeScript
-   **Styling**: Tailwind CSS
-   **Database**: SQLite (Local Dev) / Postgres (Production ready)
-   **ORM**: Prisma
-   **Auth**: NextAuth.js v5 (Google & GitHub)
-   **Payments**: Stripe (Checkout & Webhooks)
-   **Icons**: Lucide React

## 🛠️ Setup

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Environment Variables**
    Copy `.env.example` (or create `.env`) and fill in your keys:
    ```env
    DATABASE_URL="file:./dev.db"
    AUTH_SECRET="your_secret_here"
    
    # OAuth
    GOOGLE_CLIENT_ID="..."
    GOOGLE_CLIENT_SECRET="..."
    GITHUB_CLIENT_ID="..."
    GITHUB_CLIENT_SECRET="..."

    # Stripe
    STRIPE_SECRET_KEY="sk_test_..."
    STRIPE_WEBHOOK_SECRET="whsec_..."
    NEXT_PUBLIC_APP_URL="http://localhost:3000"
    ```

3.  **Database Setup**
    ```bash
    npx prisma generate
    npx prisma db push
    ```

4.  **Run Development Server**
    ```bash
    npm run dev
    ```

## 💰 Stripe Setup

1.  Create two products in Stripe Dashboard (e.g., "Pro" and "Enterprise").
2.  Update the `PLAN_CONFIG` prices in `src/app/api/stripe/checkout/route.ts` to match your pricing (in cents).
3.  **Local Webhook Testing**:
    ```bash
    stripe listen --forward-to localhost:3000/api/stripe/webhook
    ```
    Copy the webhook secret printed in the terminal to your `.env` file as `STRIPE_WEBHOOK_SECRET`.

## 📁 Project Structure

-   `src/app`: Application routes and pages.
-   `src/components`: Reusable UI components.
-   `src/lib`: Utilities (DB, Stripe, Auth helper functions).
-   `prisma/schema.prisma`: Database schema definition.

## 🚢 Deployment

Ready to ship?
1.  Push to GitHub.
2.  Connect to Vercel.
3.  Add Environment Variables in Vercel Project Settings.
4.  **Update Database**: For production, switch `provider = "sqlite"` to `"postgresql"` in `schema.prisma` and use a provider like Supabase or Neon.
