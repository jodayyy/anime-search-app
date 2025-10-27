import React from 'react';
// React Router for client-side routing between pages
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
// Redux Provider to make the store available to all components
import { Provider } from 'react-redux';

// Material-UI components for consistent theming across the app
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';

// Redux store that manages application state
import { store } from './store';
// Main pages of the application
import { SearchPage, AnimeDetailsPage } from './pages';
// ScrollToTop component for navigation convenience
import { ScrollToTop } from './components';

/**
 * Material-UI custom theme configuration
 * This defines the color palette, typography, and component styles
 * used throughout the entire application for consistency
 */
const theme = createTheme({
  // Color palette configuration
  palette: {
    mode: 'dark', // Dark mode theme
    primary: {
      main: '#2f4eae', // Lighter blue for primary actions
      dark: '#0e267d', // Medium blue for darker states
      light: '#4a6bc7', // Computed lighter variant
    },
    secondary: {
      main: '#061558', // Medium dark blue for secondary actions
      dark: '#050e39', // Dark navy for secondary dark states
      light: '#0f1f6b', // Computed lighter variant
    },
    background: {
      default: '#040409', // Very dark navy background
      paper: '#050e39', // Dark navy for cards and surfaces
    },
    text: {
      primary: '#ffffff', // White primary text
      secondary: 'rgba(255, 255, 255, 0.7)', // Semi-transparent white for secondary text
    },
  },
  // Typography settings for consistent text styling
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h3: {
      fontWeight: 700, // Bold headings for page titles
    },
    h4: {
      fontWeight: 600, // Semi-bold for section headers
    },
  },
  // Custom component styling overrides
  components: {
    // Card components get rounded corners
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 12, // More rounded corners for modern look
        },
      },
    },
    // Button styling for consistent appearance
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8, // Rounded button corners
          textTransform: 'none', // Preserve original text case (no ALL CAPS)
          fontWeight: 600, // Semi-bold button text
        },
      },
    },
  },
});

/**
 * Main App Component - Root of the application
 * 
 * This component sets up the core application structure:
 * 1. Redux Provider - Makes the global state store available to all components
 * 2. ThemeProvider - Applies Material-UI theme to all components
 * 3. CssBaseline - Normalizes CSS across different browsers
 * 4. Router - Handles client-side navigation between pages
 */
function App() {
  return (
    // Redux Provider wraps the entire app to provide access to the global state
    <Provider store={store}>
      {/* ThemeProvider applies our custom Material-UI theme */}
      <ThemeProvider theme={theme}>
        {/* CssBaseline provides consistent CSS baseline across browsers */}
        <CssBaseline />
        {/* Router enables client-side routing */}
        <Router>
          <Routes>
            {/* Home route - Shows the search page */}
            <Route path="/" element={<SearchPage />} />
            {/* Anime details route - Shows detailed information about a specific anime */}
            <Route path="/anime/:id" element={<AnimeDetailsPage />} />
            {/* Catch-all route - Redirects any unknown URLs back to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          {/* ScrollToTop button - Available on all pages */}
          <ScrollToTop />
        </Router>
      </ThemeProvider>
    </Provider>
  );
}

export default App;