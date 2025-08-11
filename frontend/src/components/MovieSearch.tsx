import { useState } from 'react';
import { TextField, InputAdornment, IconButton, Box, CircularProgress } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { useTranslation } from 'react-i18next';
import { useSearchMoviesQuery } from '../services/movieApi';

interface MovieSearchProps {
  onSearch: (query: string) => void;
}

const MovieSearch = ({ onSearch }: MovieSearchProps) => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [debouncedTerm, setDebouncedTerm] = useState('');
  
  // Debounce search term to avoid too many API calls
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    // Clear any existing timeout
    const timeoutId = setTimeout(() => {
      setDebouncedTerm(value);
      onSearch(value);
    }, 500);
    
    return () => clearTimeout(timeoutId);
  };
  
  const handleClear = () => {
    setSearchTerm('');
    setDebouncedTerm('');
    onSearch('');
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchTerm);
  };
  
  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ width: '100%', mb: 3 }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder={t('movies.search')}
        value={searchTerm}
        onChange={handleSearchChange}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          endAdornment: searchTerm && (
            <InputAdornment position="end">
              <IconButton
                aria-label="clear search"
                onClick={handleClear}
                edge="end"
              >
                <ClearIcon />
              </IconButton>
            </InputAdornment>
          ),
        }}
      />
    </Box>
  );
};

export default MovieSearch;