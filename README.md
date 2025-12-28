# Instagram Stories Clone

A polished, mobile-first Instagram Stories clone built with React, TypeScript, and Vite. Features a world-class UI with smooth interactions and no external story/carousel libraries.

![Stories Preview](preview.png)

## Features

- 📱 **Mobile-First Design** - Optimized for 390x844 (iPhone 14-ish) with a phone frame preview for desktop
- 🎨 **Premium UI** - Instagram-style gradient rings, smooth animations, skeleton loaders
- 📖 **Story Tray** - Horizontal scrollable tray with circular avatar thumbnails
- 🖼️ **Fullscreen Viewer** - Immersive story viewing experience
- ⏱️ **Auto-Advance** - Stories auto-advance every 5 seconds
- 📊 **Progress Bars** - Animated progress segments using requestAnimationFrame
- 👆 **Tap Navigation** - Left 40% = previous, Right 40% = next, Center = pause/play
- ⌨️ **Keyboard Support** - ESC to close, Arrow keys to navigate, Space to pause
- 🔄 **Loading States** - Skeleton loaders and image loading states
- 🎯 **Error Handling** - Graceful error handling with retry functionality

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS** - Custom styling (no CSS frameworks)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The app will open at [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
├── public/
│   ├── avatars/          # User avatar SVGs
│   ├── stories/          # Story content SVGs
│   └── data/
│       └── stories.json  # Story data
├── src/
│   ├── components/
│   │   ├── StoryTray.tsx     # Horizontal story thumbnails
│   │   ├── StoryViewer.tsx   # Fullscreen story modal
│   │   └── ProgressBars.tsx  # Top progress indicators
│   ├── hooks/
│   │   └── useStories.ts     # Data fetching hook
│   ├── types.ts              # TypeScript types
│   ├── styles.css            # All styles
│   ├── App.tsx               # Main app component
│   └── main.tsx              # Entry point
└── package.json
```

## Data Format

Stories are fetched from `/data/stories.json`:

```json
{
  "id": "1",
  "user": "username",
  "avatar": "/avatars/avatar1.svg",
  "image": "/stories/story1.svg",
  "timestamp": "2h ago"
}
```

## Interactions

| Action | Effect |
|--------|--------|
| Tap left 40% | Previous story |
| Tap right 40% | Next story |
| Tap center | Pause/Resume |
| ESC key | Close viewer |
| Arrow Left | Previous story |
| Arrow Right | Next story |
| Space | Pause/Resume |

## Implementation Details

### No External Libraries

All core functionality is implemented from scratch:
- **Timer**: Uses `requestAnimationFrame` for smooth 60fps progress animation
- **Navigation**: Custom tap zone detection and state management
- **Fetching**: Native `fetch` API with error handling
- **Animations**: Pure CSS transitions and keyframes

### Mobile Frame

On desktop, the app displays within a realistic iPhone frame for proper mobile preview. On actual mobile devices, the frame is removed and the app takes the full screen.

## License

MIT

