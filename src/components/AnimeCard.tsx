import React from 'react';

// Material-UI icons for visual elements
import { Star as StarIcon, PlayArrow as PlayArrowIcon } from '@mui/icons-material';
// Material-UI components for card layout and content
import { 
  Card, 
  CardMedia, 
  CardContent, 
  Typography, 
  Box, 
  Chip,
  IconButton
} from '@mui/material';

// TypeScript interface for component props
import { AnimeCardProps } from '../types';
// Utility functions for data formatting and presentation
import { 
  formatScore, 
  truncateText, 
  getPrimaryTitle, 
  formatEpisodeCount,
  isCurrentlyAiring 
} from '../utils';
import SkeletonLoader from './SkeletonLoader';

/**
 * AnimeCard Component
 * 
 * Displays anime information in a card format with the following features:
 * - Anime poster image with hover effects
 * - Score rating with star icon
 * - Status indicators (currently airing)
 * - Play button for trailers (opens in new tab)
 * - Truncated title and synopsis
 * - Type, episode count, and year chips
 * - Genre list (up to 3 genres shown)
 * - Clickable card that triggers navigation to details page
 * 
 * Props:
 * - anime: Anime object containing all the data to display
 * - onClick: Callback function for when the card is clicked
 */
const AnimeCard: React.FC<AnimeCardProps & { loading?: boolean }> = ({ anime, onClick, loading = false }) => {
  // Process anime data using utility functions for consistent formatting
  const title = getPrimaryTitle(anime);        // Gets the best available title
  const score = formatScore(anime.score);      // Formats score (handles null/undefined)
  const episodes = formatEpisodeCount(anime.episodes); // Formats episode count
  const synopsis = truncateText(anime.synopsis, 150); // Limits synopsis length

  if (loading) {
    return <SkeletonLoader width="100%" height={300} />;
  }

  return (
    <Card 
      sx={{ 
        height: '100%',  // Fill container height for grid layouts
        display: 'flex', 
        flexDirection: 'column', // Stack elements vertically
        cursor: onClick ? 'pointer' : 'default', // Show pointer when clickable
        transition: 'transform 0.2s, box-shadow 0.2s', // Smooth hover animations
        outline: '2px solid #2f4eae', // Add outline
        // Hover effect: lift card and add shadow
        '&:hover': onClick ? {
          transform: 'translateY(-4px)', // Lift up slightly
          boxShadow: 4 // Add shadow for depth
        } : {}
      }}
      onClick={onClick} // Handle card clicks for navigation
    >
      {/* Image Container with Overlays */}
      <Box sx={{ position: 'relative' }}>
        <CardMedia
          component="img"
          height="300"
          image={anime.images.jpg.large_image_url || anime.images.jpg.image_url}
          alt={title}
          sx={{ objectFit: 'cover' }} // Maintain aspect ratio, crop if needed
        />
        
        {/* Top-Left: Status Indicator (Currently Airing) */}
        <Box
          sx={{
            position: 'absolute',
            top: 8,
            left: 8,
            display: 'flex',
            gap: 1
          }}
        >
          {/* Show "Airing" chip only for currently broadcasting anime */}
          {isCurrentlyAiring(anime) && (
            <Chip 
              label="Airing" 
              size="small" 
              color="success" // Green color for active status
              sx={{ fontWeight: 'bold' }}
            />
          )}
        </Box>

        {/* Top-Right: Score Rating with Star Icon */}
        <Box
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'rgba(0, 0, 0, 0.7)', // Semi-transparent background
            borderRadius: 1,
            px: 1,
            py: 0.5
          }}
        >
          <StarIcon sx={{ color: '#FFD700', fontSize: 16, mr: 0.5 }} />
          <Typography variant="caption" sx={{ color: 'white', fontWeight: 'bold' }}>
            {score}
          </Typography>
        </Box>

        {/* Bottom-Right: Trailer Play Button (only if trailer exists) */}
        {anime.trailer?.url && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 8,
              right: 8
            }}
          >
            <IconButton
              size="small"
              sx={{
                backgroundColor: 'rgba(0, 0, 0, 0.7)', // Semi-transparent background
                color: 'white',
                '&:hover': {
                  backgroundColor: 'rgba(0, 0, 0, 0.9)' // Darker on hover
                }
              }}
              onClick={(e) => {
                e.stopPropagation(); // Prevent card click when clicking play button
                if (anime.trailer?.url) {
                  window.open(anime.trailer.url, '_blank'); // Open trailer in new tab
                }
              }}
            >
              <PlayArrowIcon fontSize="small" />
            </IconButton>
          </Box>
        )}
      </Box>

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Typography 
          variant="h6" 
          component="h2" 
          sx={{ 
            mb: 1, 
            fontWeight: 'bold',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {title}
        </Typography>

        <Box sx={{ mb: 1, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Chip label={anime.type || 'Unknown'} size="small" variant="outlined" />
          <Chip label={episodes} size="small" variant="outlined" />
          {anime.year && (
            <Chip label={anime.year.toString()} size="small" variant="outlined" />
          )}
        </Box>

        <Typography 
          variant="body2" 
          color="textSecondary" 
          sx={{ 
            flexGrow: 1,
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {synopsis || 'No synopsis available.'}
        </Typography>

        {/* Genres */}
        {anime.genres && anime.genres.length > 0 && (
          <Box sx={{ mt: 1 }}>
            <Typography variant="caption" color="textSecondary">
              Genres: {anime.genres.slice(0, 3).map(genre => genre.name).join(', ')}
              {anime.genres.length > 3 && '...'}
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default AnimeCard;