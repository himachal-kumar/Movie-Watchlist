import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Button, Chip, Paper, Grid, CircularProgress, IconButton } from '@mui/material';
import { useTranslation } from 'react-i18next';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BookmarkAddIcon from '@mui/icons-material/BookmarkAdd';
import BookmarkRemoveIcon from '@mui/icons-material/BookmarkRemove';
import { useGetMovieByIdQuery } from '../services/movieApi';
import { useAppDispatch, useAppSelector } from '../store/store';
import { addToWatchlist, removeFromWatchlist } from '../store/reducers/movieReducer';

const MovieDetails = () => {
  const { id } = useParams<{ id: string }>();
  const movieId = parseInt(id || '0', 10);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  
  // Fetch movie details
  const { data: movie, isLoading, error } = useGetMovieByIdQuery(movieId);
  
  // Check if movie is in watchlist
  const watchlist = useAppSelector(state => state.movies.watchlist);
  const isInWatchlist = watchlist.some(m => m.id === movieId);
  
  // Handle add/remove from watchlist
  const handleWatchlistToggle = () => {
    if (movie) {
      if (isInWatchlist) {
        dispatch(removeFromWatchlist(movie.id));
      } else {
        dispatch(addToWatchlist(movie));
      }
    }
  };
  
  // Handle back button
  const handleBack = () => {
    navigate(-1);
  };
  
  if (isLoading) {
    return (
      <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '50vh' }}>
        <CircularProgress />
      </Container>
    );
  }
  
  if (error || !movie) {
    return (
      <Container>
        <Box sx={{ my: 4, textAlign: 'center' }}>
          <Typography variant="h5" color="error" gutterBottom>
            {error ? 'Error loading movie' : 'Movie not found'}
          </Typography>
          <Button 
            variant="contained" 
            startIcon={<ArrowBackIcon />} 
            onClick={handleBack}
            sx={{ mt: 2 }}
          >
            Go Back
          </Button>
        </Box>
      </Container>
    );
  }
  
  return (
    <Box>
      {/* Backdrop Image */}
      <Box 
        sx={{
          position: 'relative',
          height: { xs: '200px', sm: '300px', md: '400px' },
          backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.9)), url(${movie.backdrop_path || movie.poster_path})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          mb: 4,
        }}
      >
        <Container sx={{ height: '100%', position: 'relative' }}>
          <IconButton 
            onClick={handleBack}
            sx={{ 
              position: 'absolute', 
              top: 16, 
              left: 16, 
              bgcolor: 'rgba(0,0,0,0.5)',
              color: 'white',
              '&:hover': {
                bgcolor: 'rgba(0,0,0,0.7)',
              }
            }}
          >
            <ArrowBackIcon />
          </IconButton>
          
          <Box sx={{ 
            position: 'absolute', 
            bottom: 0, 
            left: 0, 
            p: 3,
            width: '100%',
          }}>
            <Typography variant="h3" component="h1" sx={{ color: 'white', fontWeight: 'bold' }}>
              {movie.title}
            </Typography>
            <Typography variant="h6" sx={{ color: 'white', opacity: 0.8 }}>
              {new Date(movie.release_date).getFullYear()} • ⭐ {movie.vote_average.toFixed(1)}
            </Typography>
          </Box>
        </Container>
      </Box>
      
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          {/* Poster and Actions */}
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ borderRadius: 2, overflow: 'hidden' }}>
              <img 
                src={movie.poster_path} 
                alt={movie.title} 
                style={{ width: '100%', height: 'auto', display: 'block' }} 
              />
            </Paper>
            
            <Button
              variant="contained"
              fullWidth
              size="large"
              startIcon={isInWatchlist ? <BookmarkRemoveIcon /> : <BookmarkAddIcon />}
              onClick={handleWatchlistToggle}
              sx={{ mt: 2 }}
            >
              {isInWatchlist ? t('movies.remove') : t('movies.add')}
            </Button>
          </Grid>
          
          {/* Movie Details */}
          <Grid item xs={12} md={8}>
            <Typography variant="h5" gutterBottom>
              {t('movies.details')}
            </Typography>
            
            <Typography variant="body1" paragraph>
              {movie.overview}
            </Typography>
            
            <Box sx={{ mt: 3 }}>
              <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                Genres
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {movie.genres.map((genre) => (
                  <Chip 
                    key={genre.id} 
                    label={t(`genre.${genre.name.toLowerCase()}`, genre.name)} 
                    color="primary" 
                    variant="outlined" 
                  />
                ))}
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default MovieDetails;