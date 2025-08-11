import { Grid, Typography, Box, CircularProgress } from '@mui/material';
import { useTranslation } from 'react-i18next';
import MovieCard from './MovieCard';
import { Movie } from '../types/movie';
import { useAppSelector } from '../store/store';

interface MovieListProps {
  movies: Movie[];
  loading?: boolean;
  error?: string | null;
  emptyMessage?: string;
}

const MovieList = ({ 
  movies, 
  loading = false, 
  error = null, 
  emptyMessage 
}: MovieListProps) => {
  const { t } = useTranslation();
  const watchlist = useAppSelector(state => state.movies.watchlist);
  
  // Create a Set of watchlist movie IDs for faster lookup
  const watchlistIds = new Set(watchlist.map(movie => movie.id));

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Typography color="error" align="center" sx={{ p: 2 }}>
        {error}
      </Typography>
    );
  }

  if (movies.length === 0) {
    return (
      <Typography align="center" sx={{ p: 2 }}>
        {emptyMessage || t('movies.noResults')}
      </Typography>
    );
  }

  return (
    <Grid container spacing={3}>
      {movies.map((movie) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={movie.id}>
          <MovieCard 
            movie={movie} 
            isInWatchlist={watchlistIds.has(movie.id)}
          />
        </Grid>
      ))}
    </Grid>
  );
};

export default MovieList;