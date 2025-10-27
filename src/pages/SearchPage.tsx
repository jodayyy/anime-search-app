import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

import { SearchRounded as SearchIcon } from '@mui/icons-material';
import {
  Container,
  Typography,
  Grid,
  Box,
  Alert,
  Paper
} from '@mui/material';

import { useAppDispatch, useAppSelector } from '../store';
import { searchAnime, setSearchQuery, clearError, clearResults } from '../store/animeSearchSlice';
import { SearchBar, AnimeCard, LoadingSpinner, Pagination } from '../components';

const SearchPage: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  const {
    searchQuery,
    results,
    totalResults,
    loading,
    error,
    currentPage,
    totalPages,
    hasNextPage
  } = useAppSelector((state) => state.animeSearch);

  const handleSearch = (query: string) => {
    dispatch(setSearchQuery(query));

    if (query.trim()) {
      dispatch(searchAnime({ query: query.trim(), page: 1 }));
    } else {
      dispatch(clearResults()); // Clear results when query is empty
    }
  };

  const handlePageChange = (page: number) => {
    if (searchQuery.trim()) {
      dispatch(searchAnime({ query: searchQuery.trim(), page }));
      
      // Scroll to top when page changes
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAnimeClick = (animeId: number) => {
    navigate(`/anime/${animeId}`);
  };

  const handleErrorClose = () => {
    dispatch(clearError());
  };

  // Clear error when component mounts
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const renderEmptyState = () => {
    if (!searchQuery) {
      return (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '50vh',
            textAlign: 'center'
          }}
        >
          <SearchIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h4" component="h2" gutterBottom color="text.secondary">
            Discover Amazing Anime
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500 }}>
            Search for your favorite anime series and movies. Get detailed information,
            ratings, and more from our extensive database.
          </Typography>
        </Box>
      );
    }

    if (results.length === 0 && !loading) {
      return (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '40vh',
            textAlign: 'center'
          }}
        >
          <Typography variant="h5" component="h2" gutterBottom>
            No Results Found
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Try searching with different keywords or check your spelling.
          </Typography>
        </Box>
      );
    }

    return null;
  };

  // Function to render loading state with SkeletonLoader
  const renderLoadingState = () => (
    <Grid container spacing={3}>
      {Array.from({ length: 8 }).map((_, index) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={index}>
          {/* Display SkeletonLoader for each AnimeCard placeholder */}
          <AnimeCard loading anime={{
            mal_id: index, // Unique key for each skeleton loader
            url: '',
            trailer: { youtube_id: null, url: null, embed_url: null },
            approved: false,
            titles: [],
            images: { jpg: { large_image_url: '', image_url: '', small_image_url: '' }, webp: { large_image_url: '', image_url: '', small_image_url: '' } },
            title: '',
            title_english: null,
            title_japanese: null,
            title_synonyms: [],
            type: '',
            source: '',
            episodes: null,
            status: '',
            airing: false,
            aired: { from: null, to: null, prop: { from: { day: null, month: null, year: null }, to: { day: null, month: null, year: null } }, string: '' },
            duration: '',
            rating: '',
            score: null,
            scored_by: null,
            rank: null,
            popularity: 0,
            members: 0,
            favorites: 0,
            synopsis: null,
            background: null,
            season: null,
            year: null,
            broadcast: { day: null, time: null, timezone: null, string: null },
            producers: [],
            licensors: [],
            studios: [],
            genres: [],
            explicit_genres: [],
            themes: [],
            demographics: []
          }} />
        </Grid>
      ))}
    </Grid>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography
          variant="h3"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            background: 'linear-gradient(45deg, #2f4eae 30%, #0e267d 90%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            mb: 1
          }}
        >
          Anime Search
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Discover and explore anime series and movies
        </Typography>
      </Box>

      {/* Search Bar */}
      <SearchBar 
        onSearch={handleSearch} 
        loading={loading}
        placeholder="Search for anime by title..."
      />

      {/* Error Alert */}
      {error && (
        <Box sx={{ mb: 3 }}>
          <Alert 
            severity="error" 
            onClose={handleErrorClose}
            sx={{ borderRadius: 2 }}
          >
            {error}
          </Alert>
        </Box>
      )}

      {/* Loading State */}
      {loading && renderLoadingState()}

      {/* Results or Empty State */}
      {!loading && (
        <>
          {renderEmptyState()}
          
          {results.length > 0 && (
            <>
              {/* Results Info */}
              <Box sx={{ mb: 3 }}>
                <Paper elevation={1} sx={{ p: 2, borderRadius: 2, outline: '2px solid #2f4eae' }}>
                  <Typography variant="body1">
                    Found <strong>{totalResults}</strong> results for "{searchQuery}"
                  </Typography>
                </Paper>
              </Box>

              {/* Results Grid */}
              <Grid container spacing={3}>
                {results.map((anime) => (
                  <Grid item xs={12} sm={6} md={4} lg={3} key={anime.mal_id}>
                    <AnimeCard
                      anime={anime}
                      onClick={() => handleAnimeClick(anime.mal_id)}
                    />
                  </Grid>
                ))}
              </Grid>

              {/* Pagination */}
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                hasNextPage={hasNextPage}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </>
      )}
    </Container>
  );
};

export default SearchPage;