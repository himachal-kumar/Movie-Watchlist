import { useState, useEffect } from 'react';
import { Container, Typography, Box, Paper, Tabs, Tab, useTheme, useMediaQuery, Button, Fab } from '@mui/material';
import { useTranslation } from 'react-i18next';
import AddIcon from '@mui/icons-material/Add';
import MovieList from '../components/MovieList';
import MovieSearch from '../components/MovieSearch';
import AddMovieForm from '../components/AddMovieForm';
import { useGetMoviesQuery, useSearchMoviesQuery } from '../services/movieApi';
import { useAppSelector } from '../store/store';

const Movies = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [tabValue, setTabValue] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddMovieOpen, setIsAddMovieOpen] = useState(false);
  
  // Get watchlist from Redux store
  const watchlist = useAppSelector(state => state.movies.watchlist);
  
  // Fetch all movies
  const { data: allMovies, isLoading: isLoadingAll, error: errorAll } = useGetMoviesQuery();
  
  // Search movies when search query changes
  const { data: searchResults, isLoading: isLoadingSearch, error: errorSearch } = 
    useSearchMoviesQuery(searchQuery, { skip: !searchQuery });
  
  // Handle tab change
  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
    // Clear search when switching to watchlist
    if (newValue === 1) {
      setSearchQuery('');
    }
  };
  
  // Handle search
  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Switch to all movies tab when searching
    if (query && tabValue === 1) {
      setTabValue(0);
    }
  };
  
  // Check if offline
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);
  
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom align="center">
        {t('app.title')}
      </Typography>
      
      {isOffline && (
        <Paper 
          elevation={0} 
          sx={{ 
            bgcolor: 'warning.light', 
            color: 'warning.contrastText', 
            p: 2, 
            mb: 3,
            borderRadius: 2
          }}
        >
          <Typography>{t('movies.offline')}</Typography>
        </Paper>
      )}
      
      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange} 
          aria-label="movie tabs"
          variant={isMobile ? 'fullWidth' : 'standard'}
          centered={!isMobile}
        >
          <Tab label={t('movies.search')} />
          <Tab label={t('movies.watchlist')} />
        </Tabs>
      </Box>
      
      {tabValue === 0 && (
        <>
          <MovieSearch onSearch={handleSearch} />
          <MovieList 
            movies={searchQuery ? (searchResults || []) : (allMovies || [])} 
            loading={searchQuery ? isLoadingSearch : isLoadingAll}
            error={searchQuery ? errorSearch as string : errorAll as string}
          />
        </>
      )}
      
      {tabValue === 1 && (
        <>
          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
            <Button
              variant="contained"
              color="primary"
              startIcon={<AddIcon />}
              onClick={() => setIsAddMovieOpen(true)}
            >
              {t('movies.addNew')}
            </Button>
          </Box>
          <MovieList 
            movies={watchlist} 
            emptyMessage="Your watchlist is empty. Add some movies! SO THAT YOU CAN WATCH THEM AND GET YOU KNOW THERIES GENRES."
          />
        </>
      )}
      
      {/* Floating action button for mobile */}
      {tabValue === 1 && isMobile && (
        <Fab 
          color="primary" 
          aria-label={t('movies.addNew')}
          sx={{ position: 'fixed', bottom: 16, right: 16 }}
          onClick={() => setIsAddMovieOpen(true)}
        >
          <AddIcon />
        </Fab>
      )}
      
      {/* Add Movie Dialog */}
      <AddMovieForm 
        open={isAddMovieOpen}
        onClose={() => setIsAddMovieOpen(false)}
      />
    </Container>
  );
};

export default Movies;