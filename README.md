# SECDEP — Landing Pages & Frontend

This project contains two distinct landing page variations built for **St. Elizabeth Community Development Program, Inc. (SECDEP)**, a microfinance and community development NGO based in Iloilo City, Philippines.

The application is built using a modern, performant, and visual-first tech stack:
*   **Framework**: [Next.js 15+ (App Router)](https://nextjs.org/)
*   **Language**: [TypeScript](https://www.typescriptlang.org/)
*   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
*   **Icons**: Custom inline SVGs & responsive micro-interactions

---

## Brand Identity & Aesthetic

The design system incorporates SECDEP's core brand elements:
1.  **Primary Blue (`#4A9BD9`)**: Inspired by the Marian figure. Used for primary buttons, headings, and soft gradients.
2.  **Secondary Forest Green (`#2D6B3F`)**: Inspired by the traditional nipa hut. Represents growth, community, and livelihood. Used for section backdrops, cards, and accent buttons.
3.  **Accent Gold (`#D4A843`)**: Represents hope, sunbursts, and financial growth. Used for metric counters, badges, and primary calls-to-action (CTAs).
4.  **Typography**: Heading font **Outfit** for clean, modern prominence; body font **Inter** for exceptional readability.

---

## Route Variations

To allow side-by-side review and A/B testing, two page variations are available:

### 1. Traditional Layout (`/v1`)
*   **Path**: `src/app/v1/page.tsx`
*   **Focus**: Trust-building, community history, family empowerment.
*   **Key Features**: Warm natural lighting imagery, double card Mission & Vision layout, values grid, vertical historical timeline, and bottom impact stats strip.

### 2. Modern Layout (`/v2`)
*   **Path**: `src/app/v2/page.tsx`
*   **Focus**: Data-forward, dynamic, action-oriented.
*   **Key Features**: Custom animated floating canvas, bold typography, instant counter ticker stats strip, asymmetrical bento grid layout for core services, parallax-like full-bleed mission banner, bold dual-color CTA, and contact details with styled feedback form.

---

## Getting Started

### Prerequisites
Make sure you have Node.js (v18.17.0 or higher) installed.

### Setup Instructions
1.  Navigate to the project folder:
    ```bash
    cd secdep-web
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the local development server:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## Backend Integration API Scaffolding

A modular API utility is configured under `src/utils/api/` to easily connect to a future **FastAPI** backend:
*   `client.ts`: A type-safe fetch wrapper (`apiClient`) with GET/POST/PUT/DELETE methods, custom error handling, and parameter parsing.
*   `endpoints.ts`: A structured constant catalog of all REST endpoints (e.g. login, loan applications, training enrollment, contact requests).

Configure the target API base URL in your local environment file (`secdep-web/.env.local`):
```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api/v1
```

---

## Deployment to Vercel

Vercel is the recommended hosting provider for Next.js applications. Follow these steps to deploy:

### Option 1: Vercel Dashboard (Easiest)
1.  Push the repository to GitHub, GitLab, or Bitbucket.
2.  Import the repository into your Vercel Dashboard.
3.  In the project configuration:
    *   **Root Directory**: Set this to `secdep-web` (since the Next.js app is inside the subfolder).
    *   **Build Command**: `next build` (default).
    *   **Output Directory**: `.next` (default).
    *   **Environment Variables**: Add `NEXT_PUBLIC_API_URL` if you have a live FastAPI server.
4.  Click **Deploy**.

### Option 2: Vercel CLI
If you prefer deploying directly from the command line:
1.  Install Vercel CLI globally:
    ```bash
    npm install -g vercel
    ```
2.  Run the link command in the project root:
    ```bash
    vercel link
    ```
3.  Deploy:
    ```bash
    vercel --prod
    ```

---

## Project Structure

```
secdep-web/
├── public/                 # Static assets (logo, hero banners)
├── src/
│   ├── app/                # App Router routes
│   │   ├── globals.css     # Global CSS & Tailwind CSS v4 Theme
│   │   ├── layout.tsx      # Root HTML structure, fonts, SEO metadata
│   │   ├── page.tsx        # Version Selection gateway page
│   │   ├── v1/             # Traditional page route
│   │   └── v2/             # Modern page route
│   ├── components/         # Reusable UI components
│   │   ├── layout/         # Header/Footer components
│   │   └── ui/             # Reusable primitives (Buttons, Cards, Counters)
│   ├── lib/                # Static data & constant files
│   └── utils/              # API connections & helper functions
```
