/**
 * TypeScript Type Definitions for Anime Application
 * 
 * This file contains all the type definitions used throughout the application.
 * Types are based on the Jikan API response structure, which provides
 * MyAnimeList data in a structured JSON format.
 * 
 * API Documentation: https://docs.api.jikan.moe/
 */

/**
 * Anime Image Structure
 * 
 * The Jikan API provides images in both JPG and WebP formats,
 * with three different sizes for each format:
 * - image_url: Standard size (usually ~225x320px)
 * - small_image_url: Thumbnail size (usually ~50x70px) 
 * - large_image_url: Large size (usually ~300x430px)
 */
export interface AnimeImage {
  jpg: {
    image_url: string;
    small_image_url: string;
    large_image_url: string;
  };
  webp: {
    image_url: string;
    small_image_url: string;
    large_image_url: string;
  };
}

/**
 * Anime Genre Information
 * 
 * Represents a single genre/category that an anime belongs to
 * (e.g., "Action", "Comedy", "Drama", etc.)
 */
export interface AnimeGenre {
  mal_id: number;   // MyAnimeList unique identifier for this genre
  type: string;     // Type of classification (usually "anime")
  name: string;     // Human-readable genre name
  url: string;      // MyAnimeList URL for this genre
}

/**
 * Animation Studio Information
 * 
 * Represents the studio that produced the anime
 * (e.g., "Studio Ghibli", "Madhouse", "Toei Animation")
 */
export interface AnimeStudio {
  mal_id: number;   // MyAnimeList unique identifier for this studio
  type: string;     // Type of entity (usually "anime")
  name: string;     // Studio name
  url: string;      // MyAnimeList URL for this studio
}

/**
 * Anime Trailer Information
 * 
 * Contains YouTube trailer links if available.
 * All fields are optional as not all anime have trailers.
 */
export interface AnimeTrailer {
  youtube_id: string | null;  // YouTube video ID
  url: string | null;         // Full YouTube URL
  embed_url: string | null;   // YouTube embed URL for iframe
}

export interface Anime {
  mal_id: number;
  url: string;
  images: AnimeImage;
  trailer: AnimeTrailer;
  approved: boolean;
  titles: Array<{
    type: string;
    title: string;
  }>;
  title: string;
  title_english: string | null;
  title_japanese: string | null;
  title_synonyms: string[];
  type: string;
  source: string;
  episodes: number | null;
  status: string;
  airing: boolean;
  aired: {
    from: string | null;
    to: string | null;
    prop: {
      from: {
        day: number | null;
        month: number | null;
        year: number | null;
      };
      to: {
        day: number | null;
        month: number | null;
        year: number | null;
      };
    };
    string: string;
  };
  duration: string;
  rating: string;
  score: number | null;
  scored_by: number | null;
  rank: number | null;
  popularity: number;
  members: number;
  favorites: number;
  synopsis: string | null;
  background: string | null;
  season: string | null;
  year: number | null;
  broadcast: {
    day: string | null;
    time: string | null;
    timezone: string | null;
    string: string | null;
  };
  producers: AnimeStudio[];
  licensors: AnimeStudio[];
  studios: AnimeStudio[];
  genres: AnimeGenre[];
  explicit_genres: AnimeGenre[];
  themes: AnimeGenre[];
  demographics: AnimeGenre[];
}

export interface AnimeSearchResponse {
  data: Anime[];
  pagination: {
    last_visible_page: number;
    has_next_page: boolean;
    current_page: number;
    items: {
      count: number;
      total: number;
      per_page: number;
    };
  };
}

export interface AnimeDetailsResponse {
  data: Anime;
}

// Redux State Types
export interface AnimeSearchState {
  searchQuery: string;
  results: Anime[];
  totalResults: number;
  loading: boolean;
  error: string | null;
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
}

export interface AnimeDetailsState {
  anime: Anime | null;
  loading: boolean;
  error: string | null;
}

export interface RootState {
  animeSearch: AnimeSearchState;
  animeDetails: AnimeDetailsState;
}

// Component Props Types
export interface SearchBarProps {
  onSearch: (query: string) => void;
  loading?: boolean;
  placeholder?: string;
}

export interface AnimeCardProps {
  anime: Anime;
  onClick?: () => void;
}

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  hasNextPage: boolean;
}

export interface LoadingSpinnerProps {
  size?: 'small' | 'medium' | 'large';
  message?: string;
}