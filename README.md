# SRM Pokodi — Student Dashboard Platform 🎓

<div align="center">
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Zustand-764ABC?style=for-the-badge&logo=react&logoColor=white" alt="Zustand" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel Ready" />
</div>

<br />

A premium-grade, modular student dashboard built entirely on the modern web stack. It boasts a beautifully smooth, mobile-first design system utilizing **GSAP animations**, grid-based draggable components, and full external API integration without relying on persistent local storage—offering enterprise-level execution out-of-the-box.

---

## ⚡ Features

- **Draggable & Resizable Widget Engine:** Personalize the home dashboard layout. Configurations automatically persist securely in active memory using *Zustand*, minimizing data footprint.
- **Micro-Interaction Animations:** Fluid transitions everywhere—from simple button presses utilizing *GSAP*, to scalable hover events, to page-transition opacity fades leveraging native CSS.
- **Enterprise-ready SPA:** Powered by *React 19* combined with precise *Vite* module federation and *Tailwind CSS 4*. Optimized for instant load times (under 1s TTI).
- **Graceful Failovers & Guest Modes:** "Try before you buy" features natively built in allowing reviewers and devs to test the full UI without having valid authenticated credentials on hand.
- **Complete Auth Pipeline:** Protected routed dashboard utilizing `axios` interceptors delivering bearer credentials natively.

## 🚀 Quick Setup & Deployment

### Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/A-Harishraja/student-pokodi.git
   cd student-pokodi
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment:** 
   Copy the example environment credentials.
   ```bash
   cp .env.example .env
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

---

## 🌩️ Deploy to Vercel

This repository is strictly configured to execute directly on the **Vercel edge network**. SPA routing redirects are preemptively cached in the `vercel.json` file. 

1. Push your changes to your `master` or `main` branch.
2. Sign in to [Vercel](https://vercel.com).
3. Select **"Add New Project"**, import the `student-pokodi` repository.
4. **Environment Variables**: Add your `VITE_API_BASE_URL` (i.e. your Render backend URL) in Vercel's environment variables configuration step.
5. Click **Deploy**. Vercel will automatically detect *Vite* and configure the rest.

## 📂 Project Architecture

```
/src
 ├── /components      # Sharable core UI elements (Buttons, Layout Layers, Cards)
 │    └── /widgets    # Resizable grid-based card modules
 ├── /pages           # Full React routes (Login, Signup, Calendar, etc.)
 ├── /services        # Axios interceptors, REST fetch points, and Mock overrides
 └── /store           # Memory states powered natively by Zustand
```

*Built with ♥️ by A. Harishraja*
