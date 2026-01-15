# ✨ Monica's App Launcher (Magnetic Satellite)

Your cozy corner of the internet - A PWA-ready Personal App Dashboard built with Next.js 14+, Tailwind CSS v4, and Shadcn/UI.

## Features

- 🌸 **Cozy Aesthetic**: Soft pastel colors with pink, lavender, mint, and peach tones
- 📱 **PWA Ready**: Add to Home Screen on iOS/Android for a native app experience
- 👆 **Touch Friendly**: 44px+ touch targets for tablet/mobile use
- 🎨 **Floating Animations**: Smooth background animations with gradient blobs
- 🔗 **Quick Launch**: One-tap access to all your essential apps

## App Links

1. **Homeschool Planner** - Organize your learning journey
2. **Command Center** - Mission control for everything
3. **Aeon Trespass Tracker** - Track your epic adventures
4. **Experimental Lab** - Where magic happens
5. **OneNote Hub** - Central Data Source • The Brain Behind It All

## Getting Started

### Development (Local)

For best performance, run from a **local directory** (not Google Drive):

```bash
# Copy to local directory
mkdir C:\Projects\magnetic-satellite
Copy-Item -Path 'G:\My Drive\Google AI Studio\*' -Destination 'C:\Projects\magnetic-satellite' -Recurse -Exclude 'node_modules','.next'

# Navigate and install
cd C:\Projects\magnetic-satellite
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Why Local Development?

Google Drive's sync mechanism can interfere with npm's file operations, causing `TAR_ENTRY_ERROR` during installs. Running from a local directory avoids these issues.

## Tech Stack

- **Framework**: Next.js 16.1.1 (App Router + Turbopack)
- **Styling**: Tailwind CSS v4 + Shadcn/UI
- **Font**: Nunito (via next/font)
- **Deployment Target**: Vercel

## Deployment

Deploy to Vercel for the best experience:

1. Push to GitHub
2. Import repository in [Vercel](https://vercel.com)
3. Deploy!

## PWA Installation

1. Open the deployed app on your iOS/Android device
2. Tap "Share" → "Add to Home Screen"
3. Enjoy your native-feeling app launcher!

---

Built with 💕 by Monica using the Cloud Utility Belt Protocol
