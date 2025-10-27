// Redux Toolkit for creating slices and async actions
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';

// TypeScript interface for the search state
import { AnimeSearchState } from '../types';
// API service for making HTTP requests to the anime database
import { animeAPI } from '../services';

/**
 * Initial State for Anime Search
 * 
 * This defines the default state when the app starts:
 * - No search query
 * - Empty results array
 * - No pagination data
 * - Not loading
 * - No errors
 */
const initialState: AnimeSearchState = {
  searchQuery: '',
  results: [],
  totalResults: 0,
  loading: false,
  error: null,
  currentPage: 1,
  totalPages: 1,
  hasNextPage: false,
};

/**
 * Async Thunk for Anime Search
 * 
 * This is an asynchronous action that handles the entire search process:
 * 1. Makes API call to search for anime
 * 2. Handles success/failure states
 * 3. Transforms API response into the format needed by our state
 * 4. Manages request cancellation for better UX
 * 
 * Parameters:
 * - query: The search term entered by the user
 * - page: Which page of results to fetch (for pagination)
 */
export const searchAnime = createAsyncThunk(
  'animeSearch/searchAnime', // Action type identifier
  async (
    { query, page }: { query: string; page: number },
    { rejectWithValue } // Allows us to return custom error messages
  ) => {
    try {
      // Call the API service to search for anime
      const response = await animeAPI.searchAnime(query, page);

      console.log('Search response:', response);

      // Transform API response into the format our state expects
      return {
        results: response.data,                              // Array of anime objects
        totalResults: response.pagination.items.total,       // Total number of results across all pages
        currentPage: page,                                   // Current page number
        totalPages: response.pagination.last_visible_page,   // Total number of pages available
        hasNextPage: response.pagination.has_next_page,      // Whether there are more pages to load
      };
    } catch (error) {
      // Handle AbortError specially - don't treat as an error in UI
      // This happens when a user types fast and previous requests get cancelled
      if (error instanceof Error && error.name === 'AbortError') {
        return rejectWithValue('Request cancelled');
      }

      // Return a user-friendly error message for other errors
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to search anime'
      );
    }
  }
);

/**
 * Anime Search Slice
 * 
 * This slice manages all state related to anime searching:
 * - Search query
 * - Search results and pagination
 * - Loading states
 * - Error handling
 */
const animeSearchSlice = createSlice({
  name: 'animeSearch', // Namespace for this slice's actions
  initialState,
  // Synchronous reducers - these update state immediately
  reducers: {
    // Updates the current search query (used for input field)
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    // Clears all search results and resets pagination
    clearResults: (state) => {
      state.results = [];
      state.totalResults = 0;
      state.currentPage = 1;
      state.totalPages = 1;
      state.hasNextPage = false;
      state.error = null;
    },
    // Clears any error messages
    clearError: (state) => {
      state.error = null;
    },
  },
  /**
   * Extra Reducers - Handle Async Actions
   * 
   * These handle the different states of our async searchAnime action:
   * - pending: When the API call is in progress
   * - fulfilled: When the API call succeeds
   * - rejected: When the API call fails
   */
  extraReducers: (builder) => {
    builder
      // When search starts - show loading state
      .addCase(searchAnime.pending, (state) => {
        state.loading = true;
        state.error = null; // Clear any previous errors
      })
      // When search succeeds - update state with results
      .addCase(searchAnime.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload.results;           // Array of anime from API
        state.totalResults = action.payload.totalResults; // Total count for pagination
        state.currentPage = action.payload.currentPage;   // Current page number
        state.totalPages = action.payload.totalPages;     // Total pages available
        state.hasNextPage = action.payload.hasNextPage;   // Whether more pages exist
        state.error = null;                               // Clear any errors
      })
      // When search fails - show error (except for cancelled requests)
      .addCase(searchAnime.rejected, (state, action) => {
        state.loading = false;
        // Don't show error for cancelled requests (user typing fast)
        if (action.payload !== 'Request cancelled') {
          state.error = action.payload as string;
        }
      });
  },
});

// Export actions for use in components
export const { setSearchQuery, clearResults, clearError } = animeSearchSlice.actions;

// Export the reducer to be included in the store
export default animeSearchSlice.reducer;