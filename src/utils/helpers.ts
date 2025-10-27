/**
 * Utility Helper Functions
 * 
 * This file contains various utility functions used throughout the application
 * for data formatting, text processing, and performance optimization.
 */

/**
 * Debounce Function - Performance Optimization
 * 
 * Limits the rate at which a function can be called. This is especially useful
 * for search inputs to prevent excessive API calls while the user is typing.
 * 
 * How it works:
 * 1. When called, it cancels any previous timer
 * 2. Sets a new timer for the specified delay
 * 3. Only executes the function when the timer completes
 * 4. If called again before timer completes, resets the timer
 * 
 * @param func - The function to debounce
 * @param delay - Delay in milliseconds before executing the function
 * @returns A debounced version of the original function
 */
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Date Formatting Function
 * 
 * Converts API date strings into user-friendly format.
 * Handles null/undefined dates gracefully.
 * 
 * @param dateString - ISO date string from API or null
 * @returns Formatted date string like "January 15, 2023" or "Unknown"
 */
export function formatDate(dateString: string | null): string {
  if (!dateString) return 'Unknown';
  
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  } catch {
    return 'Unknown';
  }
}

/**
 * Score Formatting Function
 * 
 * Formats anime scores (ratings) for consistent display.
 * MyAnimeList scores are typically 0-10 with decimals.
 * 
 * @param score - Numeric score from API or null
 * @returns Formatted score like "8.5" or "N/A" if no score
 */
export function formatScore(score: number | null): string {
  if (!score) return 'N/A';
  return score.toFixed(1);
}

/**
 * Text Truncation Function
 * 
 * Shortens long text (like anime descriptions) to fit UI constraints.
 * Adds "..." to indicate truncation.
 * 
 * @param text - Original text or null
 * @param maxLength - Maximum characters to display
 * @returns Truncated text with "..." or empty string if no text
 */
export function truncateText(text: string | null, maxLength: number): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

/**
 * Title Selection Function
 * 
 * Anime have multiple title variations. This function selects the best
 * title to display based on availability and preference:
 * 1. English title (most accessible for English users)
 * 2. Default title (usually romanized Japanese)
 * 3. Japanese title (as fallback)
 * 4. "Unknown Title" (if all else fails)
 * 
 * @param anime - Anime object containing various title fields
 * @returns The best available title string
 */
export function getPrimaryTitle(anime: any): string {
  return anime.title_english || anime.title || anime.title_japanese || 'Unknown Title';
}

/**
 * Episode Count Formatting Function
 * 
 * Formats episode counts with proper grammar and handles edge cases.
 * 
 * @param episodes - Number of episodes or null
 * @returns Formatted string like "12 episodes" or "1 episode" or "Unknown"
 */
export function formatEpisodeCount(episodes: number | null): string {
  if (!episodes) return 'Unknown';
  return episodes === 1 ? '1 episode' : `${episodes} episodes`;
}

/**
 * Duration Formatting Function
 * 
 * Formats episode duration strings. The API provides duration in various
 * formats (e.g., "24 min per ep", "1 hr 30 min").
 * 
 * @param duration - Duration string from API or null
 * @returns Duration string or "Unknown" if not available
 */
export function formatDuration(duration: string | null): string {
  if (!duration) return 'Unknown';
  return duration;
}

/**
 * Airing Status Check Function
 * 
 * Determines if an anime is currently broadcasting new episodes.
 * This is used to show "Airing" badges on anime cards.
 * 
 * @param anime - Anime object containing airing status
 * @returns True if anime is currently airing, false otherwise
 */
export function isCurrentlyAiring(anime: any): boolean {
  return anime.airing === true;
}