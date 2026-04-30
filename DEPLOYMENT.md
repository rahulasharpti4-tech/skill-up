# SkillUp Deployment & Scaling Guide

This document outlines the steps to deploy and scale the SkillUp "Learn & Earn" platform.

## 1. Prerequisites
- Firebase Project for Firestore & Auth
- Domain name (e.g., skillup.com.np)
- Cloud Run or Vercel account

## 2. Environment Configuration
Create a `.env` file in production with:
```env
GEMINI_API_KEY=your_key
APP_URL=https://your-domain.com
NODE_ENV=production
```

## 3. Frontend Deployment (Vercel/Static)
1. Run `npm run build`.
2. Deploy the `dist/` folder to Vercel or Netlify.
3. Configure URL rewrites for SPA (redirect all routes to `index.html`).

## 4. Backend Deployment (Cloud Run)
1. Ensure `server.ts` is ready (it handles both API and static serving).
2. Dockerize the application:
   ```dockerfile
   FROM node:20
   WORKDIR /app
   COPY . .
   RUN npm install
   RUN npm run build
   EXPOSE 3000
   CMD ["npm", "start"]
   ```
3. Deploy to Google Cloud Run.

## 5. Database & Security
1. Deploy Firestore rules: `firebase deploy --only firestore:rules`.
2. Initialize Admin users manually in the `admins` collection.

## 6. Scaling Strategy
- **Caching:** Use Redis for API response caching (courses, blog).
- **Images:** Use a CDN (Cloudinary or Imgix) for course thumbnails.
- **Affiliate Logic:** Use Firebase Cloud Functions for atomic balance updates with `runTransaction`.
- **Global Reach:** If expanding beyond Nepal, integrate Stripe alongside local payment gateways.

---

*Designed for high-scale EdTech growth.*
