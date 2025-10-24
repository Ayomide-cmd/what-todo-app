# what-ToDo🫧

A todo app built with react and converted to Vue.js 3, TypeScript, and CRDTs for offline-first real-time synchronization.

## ✨ Features

- 🫧 **Offline-First Architecture**: Works seamlessly without internet
- 💝 **Real-time Sync**: CRDT-based conflict resolution
- 💾 **IndexedDB Storage**: Persistent local data storage
- 💖 **Beautiful Pink Theme**: Delightful feminine design
- 🔄 **Automatic Sync**: Syncs operations when connection returns
- ⚡ **Fast & Responsive**: Built with Vite and Vue 3 Composition API

## 🛠️ Tech Stack

- **Vue 3** - Progressive JavaScript framework with Composition API
- **TypeScript** - Type-safe development
- **Pinia** - Intuitive state management
- **IndexedDB** - Browser database for offline storage
- **CRDTs** - Conflict-free Replicated Data Types for sync
- **Vite** - Lightning-fast build tool

## 🚀 Getting Started

### Installation

1. Clone or download the project
2. Install dependencies:
```bash
   npm install
```

### Development

Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 📖 How It Works

### CRDT Architecture

The app uses **Conflict-free Replicated Data Types** (CRDTs) to ensure data consistency:

- **Unique IDs**: Each todo has a timestamp-based unique ID
- **Client Tracking**: Operations are tagged with client ID
- **Last-Write-Wins**: Conflicts resolved by timestamp
- **Operation Log**: All changes logged for sync

### Offline-First Design

1. **Local Storage**: All data stored in IndexedDB
2. **Operation Queue**: Changes queued when offline
3. **Auto Sync**: Queue processed when connection restored
4. **Merge Strategy**: Incoming changes merged using CRDT rules

### Data Flow