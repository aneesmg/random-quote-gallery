# Unsplash Gallery

A React image gallery powered by the Unsplash API with a dark glassmorphism design.

## Prerequisites

- Node.js 18+
- An Unsplash API key (free — 50 requests/hour)

## Getting an Unsplash API Key

1. Go to [unsplash.com/developers](https://unsplash.com/developers) and sign up / log in
2. Create a new application
3. Copy your **Access Key** from the app dashboard

## Setup

```bash
# Install dependencies
npm install

# Create environment file
cp .env .env

# Edit .env and add your Unsplash Access Key
# VITE_UNSPLASH_ACCESS_KEY=your_access_key_here

# Start the dev server
npm run dev
```

Open the URL shown in the terminal (default `http://localhost:5173`).

## Build for Production

```bash
npm run build
npm run preview
```

## Features

- Search any topic — results load with 500ms debounce
- Glassmorphism cards with hover scale + glow
- Download any image (respects Unsplash API download tracking)
- Fully responsive: 4 columns desktop → 2 tablet → 1 mobile
- Skeleton shimmer loading state + staggered fade-in
- Rate-limit error handling for Unsplash free tier
