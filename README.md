# Anime Search App

A modern React TypeScript application for searching and exploring anime series and movies using the Jikan API (MyAnimeList unofficial API). Built with Material-UI, Redux Toolkit, and React Router for a seamless user experience.

Check out the live version of the Anime Search App here:
[Anime Search App](https://joday-anime-search-app.netlify.app/)

## 🌟 Features

### Core Functionality
- **Anime Search**: Search through thousands of anime titles with real-time results
- **Detailed Information**: View comprehensive details including synopsis, ratings, episodes, genres, and more
- **Pagination**: Navigate through search results with smooth pagination controls
- **Debounced Search**: Intelligent search that prevents excessive API calls while typing

## 🚀 Tech Stack

### Frontend Framework
- **React 19.2.0** - Latest React with concurrent features
- **TypeScript 4.9.5** - Type-safe development
- **React Router DOM 7.9.4** - Client-side routing

### State Management
- **Redux Toolkit 2.9.2** - Modern Redux with simplified syntax
- **React Redux 9.2.0** - React bindings for Redux

### UI Framework
- **Material-UI 5.18.0** - Modern React component library
- **Emotion** - CSS-in-JS styling solution
- **Material Icons** - Comprehensive icon library

### Development Tools
- **Create React App** - Build tooling and development server
- **Jest & Testing Library** - Unit and integration testing
- **ESLint** - Code linting and quality

### API Integration
- **Jikan API v4** - Unofficial MyAnimeList REST API
- **Fetch API** - Native HTTP client with AbortController support

## 📁 Project Structure

```
src/
├── components/              # Reusable UI components
│   ├── AnimeCard.tsx        # Individual anime display card
│   ├── SearchBar.tsx        # Search input with debouncing
│   ├── Pagination.tsx       # Navigation through results
│   ├── ScrollToTop.tsx      # Scroll to top
│   ├── LoadingSpinner.tsx   # Loading state indicator
│   ├── SkeletonLoader.tsx   # Placeholder loading components
│   └── index.ts             # Components configuration
├── pages/                   # Main application pages
│   ├── SearchPage.tsx       # Home page with search functionality
│   ├── AnimeDetailsPage.tsx # Detailed anime information
│   └── index.ts             # Pages configuration
├── services/                # External API integration
│   ├── animeAPI.ts          # Jikan API service layer
│   └── index.ts             # Services configuration
├── store/                   # Redux state management
│   ├── animeSearchSlice.ts  # Search state management
│   ├── animeDetailsSlice.ts # Details state management
│   └── index.ts             # Store configuration
├── types/                   # TypeScript type definitions
│   ├── anime.ts             # API response and component types
│   └── index.ts             # Types configuration
├── utils/                   # Utility functions
│   ├── helpers.ts           # Formatting and helper functions
│   └── index.ts             # Utils configuration
└── App.tsx                  # Main application component
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd anime-search-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

### Alternative Development Port
To run on port 4000:
```bash
npm run dev
```

## 📱 Usage Guide

### Searching for Anime
1. Enter an anime title in the search bar
2. Results appear automatically as you type (debounced)
3. Use pagination controls to browse through results
4. Click on any anime card to view detailed information

### Viewing Anime Details
- **Basic Information**: Title, type, episodes, duration, status
- **Ratings**: MyAnimeList score and popularity rank
- **Content Details**: Synopsis, genres, studios, producers
- **Media**: High-quality poster images and trailer links
- **Metadata**: Air dates, season, broadcast information

## 🌟 Bonus Implementation

This project includes several enhanced features:

### User Experience Enhancements

- **Interactive Card Animations and consistent Material-UI.**
- **Custom reusable skeleton loader with configurable variants.**
- **Responsive layout for all screen sizes (eg. xs=12, sm=6, md=4, lg=3).**

### Technical Enhancements

- **API timeouts and connection issues handler including specific error messages for 404 (not found) and other HTTP errors.**
- **Automatic cancellation of outdated search requests and proper cleanup of pending requests on new searches.**

## 🌐 Live Demo

Check out the live version of the Anime Search App here:
[Anime Search App](https://joday-anime-search-app.netlify.app/)
