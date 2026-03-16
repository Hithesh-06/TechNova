# AarogyaAI

**Passive Workplace Health Intelligence System**

AarogyaAI is an AI-powered health screening platform designed to detect physical and mental health risks in the workforce using passive camera and voice analysis. It provides an immediate health risk assessment and alerts users to potential issues before they become critical.

This hackathon project simulates the core functionality of a passive wellness kiosk.

## Features

- 📸 **Camera Health Scan**: AI simulation that detects anaemia risk, diabetes indicators, stress, and sleep deprivation from facial analysis. Computes an estimated heart rate.
- 🎙️ **Voice Mental Health Scan**: Analyzes 10 seconds of speech using the Web Speech API to determine stress, depression risk, burnout, and anxiety levels.
- 📊 **Workplace Dashboard**: An admin view tracking daily scanned workers, risk distribution, trends over 7 days, and an interactive risk heatmap.
- 👥 **Worker Profiles**: Individual health history tracking with visual trending and alert logs.
- 📱 **SMS Alert Simulation**: Triggers automatic mock-SMS notifications when a HIGH RISK condition is detected.
- 💬 **Wellness Chatbot**: An AI assistant for quick mental wellness tips and stress management.
- 🌐 **Multilingual & Accessible**: Supports English, Hindi, and Tamil. Includes a "Low Data Mode" that disables heavy animations for rural/low-bandwidth deployments.

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: TailwindCSS, Framer Motion (animations), built-in glassmorphism design system
- **Icons & Charts**: Lucide React, Recharts
- **Database/Backend**: Supabase
- **Sensors**: React Webcam, Web Speech API

## Getting Started

### 1. Database Setup
1. Create a [Supabase](https://supabase.com/) project.
2. Go to the SQL Editor and run the queries found in `supabase/schema.sql`.

### 2. Environment Variables
Copy the example environment file:
```bash
cp .env.local.example .env.local
```
Add your Supabase credentials:
```
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 3. Install Dependencies
```bash
npm install
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

This Next.js app is optimized for deployment on Vercel.

1. Push your code to GitHub.
2. Import the project in Vercel.
3. Add your `NEXT_PUBLIC_SUPABASE_...` environment variables in the Vercel project settings.
4. Deploy!

## Note on Hackathon Scope

> **Disclaimer**: This is a prototype built for a hackathon. The AI health analysis is a **simulation** designed to demonstrate the user experience and platform capabilities. It uses deterministic random scoring to generate realistic-looking health metrics. It is not diagnosing real medical conditions.
