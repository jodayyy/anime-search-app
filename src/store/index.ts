// Redux Toolkit for efficient store setup and state management
import { configureStore } from '@reduxjs/toolkit';
// Typed hooks for better TypeScript integration with Redux
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
// Individual state slices that manage different parts of the application state
import animeSearchReducer from './animeSearchSlice';
import animeDetailsReducer from './animeDetailsSlice';
// TypeScript type for the complete application state
import { RootState } from '../types';

/**
 * Redux Store Configuration
 * 
 * This creates the main Redux store that manages all application state.
 * The store is divided into different "slices" that handle specific features:
 * - animeSearch: Manages search results, pagination, and search state
 * - animeDetails: Manages detailed information about a selected anime
 */
export const store = configureStore({
  reducer: {
    animeSearch: animeSearchReducer,    // Handles anime search functionality
    animeDetails: animeDetailsReducer,  // Handles anime details page functionality
  },
  // Middleware configuration for additional store behavior
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore certain actions that may contain non-serializable data
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

// TypeScript type for the dispatch function with all available actions
export type AppDispatch = typeof store.dispatch;

/**
 * Typed Redux Hooks
 * 
 * These hooks provide TypeScript support for Redux operations:
 * - useAppDispatch: Typed version of useDispatch for triggering actions
 * - useAppSelector: Typed version of useSelector for accessing state
 * 
 * Using these instead of the regular Redux hooks ensures type safety
 * and better IntelliSense support in your IDE.
 */
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export default store;