import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

import {
  Container,
  Typography,
  Box,
  Card,
  CardMedia,
  Chip,
  Button,
  Grid,
  Divider,
  Alert,
  IconButton,
  Paper
} from '@mui/material';
import {
  ArrowBack as ArrowBackIcon,
  Star as StarIcon,
  PlayArrow as PlayArrowIcon,
  CalendarToday as CalendarIcon,
  Tv as TvIcon,
  AccessTime as TimeIcon,
  People as PeopleIcon
} from '@mui/icons-material';

import { useAppDispatch, useAppSelector } from '../store';
import { fetchAnimeDetails, clearError } from '../store/animeDetailsSlice';
import { LoadingSpinner } from '../components';
import SkeletonLoader from '../components/SkeletonLoader';
import {
  formatScore,
  getPrimaryTitle,
  formatEpisodeCount,
  formatDuration,
  isCurrentlyAiring
} from '../utils';

const AnimeDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { anime, loading, error } = useAppSelector((state) => state.animeDetails);

  useEffect(() => {
    if (id) {
      dispatch(fetchAnimeDetails(Number(id)));
    }
  }, [id, dispatch]);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleBack = () => {
    navigate(-1);
  };

  const handleErrorClose = () => {
    dispatch(clearError());
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          {/* Left Column - Picture Skeleton Loader */}
          <Grid item xs={12} md={4}>
            <SkeletonLoader variant="rounded" width="100%" height={500} />
          </Grid>

          {/* Right Column - Text Skeleton Loaders */}
          <Grid item xs={12} md={8}>
            <SkeletonLoader variant="rounded" width="100%" height={500} />
            <Box sx={{ mt: 2 }}>
              <SkeletonLoader variant="text" width="60%" height={40} />
              <SkeletonLoader variant="text" width="80%" height={20} />
              <SkeletonLoader variant="text" width="80%" height={20} />
            </Box>
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ mb: 3 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            sx={{ mb: 2, outline: '2px solid #2f4eae' }} // Add outline
          >
            Back to Search
          </Button>
        </Box>
        <Alert 
          severity="error" 
          onClose={handleErrorClose}
          sx={{ borderRadius: 2 }}
        >
          {error}
        </Alert>
      </Container>
    );
  }

  if (!anime) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ mb: 3 }}>
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
            sx={{ mb: 2, outline: '2px solid #2f4eae' }} // Add outline
          >
            Back to Search
          </Button>
        </Box>
        <Alert severity="info">
          Anime not found.
        </Alert>
      </Container>
    );
  }

  const title = getPrimaryTitle(anime);
  const score = formatScore(anime.score);
  const episodes = formatEpisodeCount(anime.episodes);
  const duration = formatDuration(anime.duration);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Back Button */}
      <Box sx={{ mb: 3 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
          sx={{ mb: 2, outline: '2px solid #2f4eae' }} // Add outline
        >
          Back to Search
        </Button>
      </Box>

      <Grid container spacing={4}>
        {/* Left Column - Image and Basic Info */}
        <Grid item xs={12} md={4}>
          <Card elevation={3} sx={{ borderRadius: 2, outline: '2px solid #2f4eae' }}>
            <Box sx={{ position: 'relative' }}>
              <CardMedia
                component="img"
                image={anime.images.jpg.large_image_url || anime.images.jpg.image_url}
                alt={title}
                sx={{ 
                  width: '100%',
                  height: { xs: 400, md: 500 },
                  objectFit: 'cover',
                }}
              />
              
              {/* Status and Score Overlay */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 16,
                  left: 16,
                  display: 'flex',
                  gap: 1,
                  flexDirection: 'column'
                }}
              >
                {isCurrentlyAiring(anime) && (
                  <Chip 
                    label="Currently Airing" 
                    color="success"
                    sx={{ fontWeight: 'bold' }}
                  />
                )}
                {anime.status && (
                  <Chip 
                    label={anime.status} 
                    variant="filled"
                    sx={{ backgroundColor: 'rgba(4, 4, 9, 0.8)', color: 'white' }}
                  />
                )}
              </Box>

              <Box
                sx={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  display: 'flex',
                  alignItems: 'center',
                  backgroundColor: 'rgba(5, 14, 57, 0.9)',
                  borderRadius: 2,
                  px: 2,
                  py: 1
                }}
              >
                <StarIcon sx={{ color: '#FFD700', fontSize: 20, mr: 1 }} />
                <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>
                  {score}
                </Typography>
              </Box>

              {/* Trailer Button */}
              {anime.trailer?.url && (
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 16,
                    right: 16
                  }}
                >
                  <IconButton
                    size="large"
                    sx={{
                      backgroundColor: 'rgba(5, 14, 57, 0.8)',
                      color: 'white',
                      '&:hover': {
                        backgroundColor: 'rgba(6, 21, 88, 0.9)',
                        transform: 'scale(1.05)'
                      }
                    }}
                    onClick={() => {
                      if (anime.trailer?.url) {
                        window.open(anime.trailer.url, '_blank');
                      }
                    }}
                  >
                    <PlayArrowIcon fontSize="large" />
                  </IconButton>
                </Box>
              )}
            </Box>
          </Card>
        </Grid>

        {/* Right Column - Details */}
        <Grid item xs={12} md={8}>
          <Box>
            {/* Title Section */}
            <Typography 
              variant="h3" 
              component="h1" 
              gutterBottom
              sx={{ 
                fontWeight: 'bold',
                background: 'linear-gradient(45deg, #2f4eae 30%, #0e267d 90%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}
            >
              {title}
            </Typography>

            {/* Alternative Titles */}
            {(anime.title_english || anime.title_japanese) && (
              <Box sx={{ mb: 3 }}>
                {anime.title_english && anime.title_english !== anime.title && (
                  <Typography variant="h6" color="text.secondary">
                    English: {anime.title_english}
                  </Typography>
                )}
                {anime.title_japanese && anime.title_japanese !== anime.title && (
                  <Typography variant="h6" color="text.secondary">
                    Japanese: {anime.title_japanese}
                  </Typography>
                )}
              </Box>
            )}

            {/* Quick Stats */}
            <Paper elevation={1} sx={{ p: 3, mb: 3, borderRadius: 2, outline: '2px solid #2f4eae' }}>
              <Grid container spacing={3}>
                <Grid item xs={6} sm={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <TvIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="body2" color="text.secondary">
                      Type
                    </Typography>
                  </Box>
                  <Typography variant="body1" fontWeight="bold">
                    {anime.type || 'Unknown'}
                  </Typography>
                </Grid>

                <Grid item xs={6} sm={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <TvIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="body2" color="text.secondary">
                      Episodes
                    </Typography>
                  </Box>
                  <Typography variant="body1" fontWeight="bold">
                    {episodes}
                  </Typography>
                </Grid>

                <Grid item xs={6} sm={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <TimeIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="body2" color="text.secondary">
                      Duration
                    </Typography>
                  </Box>
                  <Typography variant="body1" fontWeight="bold">
                    {duration}
                  </Typography>
                </Grid>

                <Grid item xs={6} sm={3}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <CalendarIcon sx={{ mr: 1, color: 'primary.main' }} />
                    <Typography variant="body2" color="text.secondary">
                      Year
                    </Typography>
                  </Box>
                  <Typography variant="body1" fontWeight="bold">
                    {anime.year || 'Unknown'}
                  </Typography>
                </Grid>

                {anime.scored_by && (
                  <Grid item xs={6} sm={3}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <PeopleIcon sx={{ mr: 1, color: 'primary.main' }} />
                      <Typography variant="body2" color="text.secondary">
                        Scored by
                      </Typography>
                    </Box>
                    <Typography variant="body1" fontWeight="bold">
                      {anime.scored_by.toLocaleString()}
                    </Typography>
                  </Grid>
                )}
              </Grid>
            </Paper>

            {/* Genres */}
            {anime.genres && anime.genres.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Genres
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {anime.genres.map((genre) => (
                    <Chip 
                      key={genre.mal_id} 
                      label={genre.name}
                      color="primary"
                      variant="outlined"
                      sx={{ outline: '1px solid #2f4eae' }}
                    />
                  ))}
                </Box>
              </Box>
            )}

            {/* Synopsis */}
            {anime.synopsis && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="h6" gutterBottom>
                  Synopsis
                </Typography>
                <Typography variant="body1" paragraph>
                  {anime.synopsis}
                </Typography>
              </Box>
            )}

            {/* Additional Information */}
            <Divider sx={{ my: 3 }} />
            
            {/* Studios */}
            {anime.studios && anime.studios.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Studios
                </Typography>
                <Typography variant="body2">
                  {anime.studios.map(studio => studio.name).join(', ')}
                </Typography>
              </Box>
            )}

            {/* Source */}
            {anime.source && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Source
                </Typography>
                <Typography variant="body2">
                  {anime.source}
                </Typography>
              </Box>
            )}

            {/* Aired Date */}
            {anime.aired?.string && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Aired
                </Typography>
                <Typography variant="body2">
                  {anime.aired.string}
                </Typography>
              </Box>
            )}

            {/* Rating */}
            {anime.rating && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                  Rating
                </Typography>
                <Typography variant="body2">
                  {anime.rating}
                </Typography>
              </Box>
            )}
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AnimeDetailsPage;