# ✈️ TOL Travel Agency - Production Ready Web Platform

A highly polished, production-ready, and mobile-responsive React web application built for **TOL Travel Agency**. Utilizing a modern, component-driven, and modular architecture with React 19, Vite 6, Tailwind CSS v4, and Framer Motion.

---

## 🌟 Core Application Highlights

- **Dynamic Interactive Itinerary Planner**: A custom smart estimator allowing travelers to choose destination styles (Beach, Historical, Adventure, Nature, City), comfort levels (Budget, Medium, Premium), and duration to instantly calculate cost expectations and build customized, day-by-day itineraries.
- **Somatic Multi-Step Booking Flow**: A high-fidelity, interactive reservation modal (`BookModal.tsx`) that generates customized passenger boarding passes, includes real-time price counters, and integrates easy call-to-actions including WhatsApp direct links pre-loaded with reference IDs.
- **Curated Travel Destinations**: Rich data models (`data.ts`) powering elegant grid cards with custom category-filtering tabs, live query filters, client-side favorites toggling, detailed highlight lists, and star ratings.
- **High Fidelity SVG Logo Branding**: A mathematically precise SVG representation of the TOL Travel Agency globe-and-plane identity, ensuring crisp rendering across any display density (Mobile, Tablet, Desktop) without raster artifacts.
- **Visual Theme & Typography**: Custom brand color variables injected through Tailwind CSS v4 (`#0289d7` primary, `#042957` accent, `#fefdfe` background) paired with modern **Inter** and **Space Grotesk** display typography.

---

## 📂 Scalable Folder Structure

This project adopts a clean, modular frontend structure designed for horizontal scalability, high performance, and simple maintainability:

```text
├── .env.example              # Example environment configurations
├── .gitignore                # Git paths to ignore (node_modules, build outputs, etc)
├── index.html                # Main SPA markup entry
├── metadata.json             # AI Studio configuration and permissions
├── package.json              # App dependencies, engines, and run scripts
├── tsconfig.json             # Strict TypeScript compiler options
├── vite.config.ts            # Vite 6 config with module aliasing & HMR rules
│
└── src/
    ├── App.tsx               # Main application layout assembler & fold controller
    ├── main.tsx              # React client mounting entry
    ├── index.css             # Tailwind CSS v4 configurations, theme variables, and global resets
    ├── types.ts              # Strict TypeScript interfaces (Destination, Booking, Itinerary)
    ├── data.ts               # Hardened static records (Destinations, Reviews, Services, Sample plans)
    ├── vite-env.d.ts         # Global asset type declarations (JPG, PNG, SVG)
    │
    ├── assets/
    │   └── images/
    │       └── hero_travel_banner_*.jpg  # Breathtaking photorealistic global landmark banner
    │
    └── components/
        ├── Navbar.tsx        # Sticky layout header with responsive navigation, CTAs, and SVG branding
        ├── Hero.tsx          # Dynamic splash hero fold with call-to-actions & custom counts
        ├── AboutUs.tsx       # Narrative block describing legacy, certified safety, and key values
        ├── Services.tsx      # Comprehensive list of services and certified visa consulting department
        ├── Destinations.tsx  # Dynamic list of tours with real-time query, categories, and tags
        ├── WhyChooseUs.tsx   # Trust cards and authority signals for the travel group
        ├── TravelPlanner.tsx # Cost estimator & custom day-by-day activity planner
        ├── Reviews.tsx       # Customer testimonials with star reviews and organic social metrics
        ├── Contact.tsx       # Comprehensive booking & feedback form with live confirmation receipts
        ├── Footer.tsx        # Sticky footer with navigation matrices, contact addresses, and certification badges
        └── BookModal.tsx     # Double-step transaction wizard generating custom boarding pass vouchers
```

---

## 🛠️ Complete Installation & Setup Guide

### 1. Prerequisites
Ensure you have the following installed on your developer machine:
- **Node.js**: `v18.0.0` or higher (Recommended: `v20.x` or `v22.x`)
- **npm** or **Yarn**

### 2. Local Installation
Follow these commands to clone, install dependencies, and spin up the developer server:

```bash
# Install the required project dependencies
npm install

# Run the development server locally (Runs on port 3000)
npm run dev
```
*The local development server will be hosted at `http://localhost:3000`.*

### 3. Production Compilation & Optimization
Compile the application into static HTML, optimized CSS, and highly minified JavaScript bundles for production deployment (e.g., Netlify, Vercel, Cloud Run, or GitHub Pages):

```bash
# Run strict TypeScript compiler checks and compile static bundles
npm run build
```
*This produces optimized, deployable files in the `/dist` directory.*

### 4. Code Quality & Standards
Run the linter to ensure syntax consistency and prevent TypeScript runtime type exceptions:

```bash
# Execute compiler assertions
npm run lint
```

---

## 🚀 Pushing the Website to GitHub

Follow this step-by-step terminal checklist to push this project onto your personal GitHub account:

### Step A: Initialize Local Git Repository
If you haven't initialized a git directory in the project root:
```bash
# Initialize a local Git repository
git init

# Stage all files for commit
git add .

# Create the initial commit
git commit -m "feat: complete initial foundation for TOL Travel Agency website"
```

### Step B: Create a Remote Repository on GitHub
1. Log in to your personal [GitHub](https://github.com) account.
2. Click the **"+"** icon in the top-right corner and select **New repository**.
3. Fill in the parameters:
   - **Repository name**: `tol-travel-agency`
   - **Description**: `Official web platform for TOL Travel Agency.`
   - Keep the repository **Public** (or Private) according to your preferences.
   - **CRITICAL**: Do **NOT** check any boxes for "Add a README", "Add .gitignore", or "Choose a license" (as these files are already configured and present in this foundation).
4. Click **Create repository**.

### Step C: Connect Local Repo and Push
Copy your remote GitHub URL (e.g., `https://github.com/YOUR_USERNAME/tol-travel-agency.git`) and run the following commands in your workspace root:

```bash
# Rename the primary branch to 'main'
git branch -M main

# Associate your local repository with the GitHub remote host
git remote add origin https://github.com/YOUR_USERNAME/tol-travel-agency.git

# Push the staged codebase safely to GitHub
git push -u origin main
```

*(Replace `YOUR_USERNAME` with your actual GitHub username).*

---

## 🛟 Verified Technical Stack & Version Alignment

| Dependency | Target Version | Purpose |
| :--- | :--- | :--- |
| **React** | `^19.0.1` | Ultra-fast declarative view rendering |
| **TypeScript** | `~5.8.2` | Strict compile-time typing security |
| **Vite** | `^6.2.3` | Lightweight, lightning-fast bundler |
| **Tailwind CSS** | `^4.1.14` | Modular utility styling framework |
| **Framer Motion** | `^12.23.24` | Seamless scrolling transitions and modal physics |
| **Lucide React** | `^0.546.0` | Accessible and sleek geometric vector icons |

---

*Crafted on behalf of **TOL Travel Agency** with absolute professional commitment. Designed to satisfy rigorous UX design standards and high-performance requirements.*
