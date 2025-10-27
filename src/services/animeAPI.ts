// TypeScript interfaces for API response structure
import { AnimeSearchResponse, AnimeDetailsResponse } from '../types';

/**
 * Jikan API Base URL
 * 
 * Jikan is a free, open-source API for MyAnimeList data.
 * It provides comprehensive information about anime, manga, characters, etc.
 * API Documentation: https://docs.api.jikan.moe/
 */
const BASE_URL = 'https://api.jikan.moe/v4';

/**
 * Request Cancellation Management
 * 
 * AbortController is used to cancel previous search requests when a new one starts.
 * This prevents race conditions where an older, slower request might overwrite
 * the results of a newer, faster request.
 */
let searchAbortController: AbortController | null = null;

/**
 * Anime API Service
 * 
 * This service provides methods to interact with the Jikan API.
 * It handles HTTP requests, error handling, and request cancellation.
 */
export const animeAPI = {
  /**
   * Search for Anime with Pagination
   * 
   * Searches the Jikan API for anime matching the given query.
   * Supports pagination and automatic request cancellation.
   * 
   * @param query - The search term (anime title, keyword, etc.)
   * @param page - Page number for pagination (defaults to 1)
   * @returns Promise containing search results and pagination info
   */
  searchAnime: async (
    query: string, 
    page: number = 1
  ): Promise<AnimeSearchResponse> => {
    // Cancel any previous search request to prevent race conditions
    if (searchAbortController) {
      searchAbortController.abort();
    }

    // Create new AbortController for this specific request
    searchAbortController = new AbortController();

    try {
      // Make the API request with search parameters
      const response = await fetch(
        `${BASE_URL}/anime?q=${encodeURIComponent(query)}&page=${page}&limit=20`,
        {
          signal: searchAbortController.signal, // Enable request cancellation
        }
      );

      // Check if the HTTP request was successful
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Parse the JSON response
      const data = await response.json();
      
      // Reset abort controller after successful request
      searchAbortController = null;
      
      return data;
    } catch (error) {
      // Reset abort controller regardless of error type
      searchAbortController = null;
      
      // Re-throw AbortError without modification (this is expected behavior)
      if (error instanceof Error && error.name === 'AbortError') {
        throw error;
      }
      
      // Handle other network or parsing errors
      if (error instanceof Error) {
        throw new Error(`Failed to search anime: ${error.message}`);
      }
      
      // Fallback for unknown error types
      throw new Error('Failed to search anime: Unknown error');
    }
  },

  /**
   * Get Detailed Information About a Specific Anime
   * 
   * Fetches comprehensive details about a single anime including:
   * - Full description/synopsis
   * - Episode count and duration
   * - Air dates and status
   * - Genres and studios
   * - Ratings and popularity
   * 
   * @param animeId - The unique MyAnimeList ID for the anime
   * @returns Promise containing detailed anime information
   */
  getAnimeDetails: async (animeId: number): Promise<AnimeDetailsResponse> => {
    try {
      // Make request to the specific anime endpoint
      const response = await fetch(`${BASE_URL}/anime/${animeId}`);

      // Handle different types of HTTP errors
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Anime not found');
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Parse and return the anime details
      const data = await response.json();
      
      return data;
    } catch (error) {
      // Provide meaningful error messages
      if (error instanceof Error) {
        throw new Error(`Failed to get anime details: ${error.message}`);
      }
      throw new Error('Failed to get anime details: Unknown error');
    }
  },

  /**
   * Cancel Ongoing Search Requests
   * 
   * Manually cancels any pending search requests.
   * Useful for cleanup when components unmount or when you need
   * to stop all pending requests immediately.
   */
  cancelSearch: () => {
    if (searchAbortController) {
      searchAbortController.abort();
      searchAbortController = null;
    }
  }
};

export default animeAPI;