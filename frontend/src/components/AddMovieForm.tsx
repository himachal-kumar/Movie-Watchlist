import { useState } from 'react';
import { 
  Dialog, 
  DialogTitle, 
  DialogContent, 
  DialogActions, 
  TextField, 
  Button, 
  Box, 
  Typography,
  Chip,
  Autocomplete,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Movie, Genre } from '../types/movie';
import { useAppDispatch } from '../store/store';
import { addToWatchlist } from '../store/reducers/movieReducer';

interface AddMovieFormProps {
  open: boolean;
  onClose: () => void;
}

const genreOptions: Genre[] = [
  { id: 28, name: 'Action' },
  { id: 12, name: 'Adventure' },
  { id: 16, name: 'Animation' },
  { id: 35, name: 'Comedy' },
  { id: 80, name: 'Crime' },
  { id: 18, name: 'Drama' },
  { id: 14, name: 'Fantasy' },
  { id: 27, name: 'Horror' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Science Fiction' },
  { id: 53, name: 'Thriller' }
];

const AddMovieForm = ({ open, onClose }: AddMovieFormProps) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  
  const [title, setTitle] = useState('');
  const [overview, setOverview] = useState('');
  const [posterUrl, setPosterUrl] = useState('');
  const [releaseDate, setReleaseDate] = useState('');
  const [rating, setRating] = useState<number>(5.0);
  const [selectedGenres, setSelectedGenres] = useState<Genre[]>([]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate a unique ID (in a real app, this would come from the backend)
    const newId = Date.now();
    
    const newMovie: Movie = {
      id: newId,
      title,
      overview,
      poster_path: posterUrl || 'https://via.placeholder.com/500x750?text=No+Image',
      release_date: releaseDate,
      vote_average: rating,
      genres: selectedGenres
    };
    
    dispatch(addToWatchlist(newMovie));
    handleClose();
  };
  
  const handleClose = () => {
    // Reset form
    setTitle('');
    setOverview('');
    setPosterUrl('');
    setReleaseDate('');
    setRating(5.0);
    setSelectedGenres([]);
    onClose();
  };
  
  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>{t('movies.addNew')}</DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                autoFocus
                margin="dense"
                label={t('movies.title', 'Title')}
                type="text"
                fullWidth
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                margin="dense"
                label={t('movies.overview', 'Overview')}
                multiline
                rows={4}
                fullWidth
                required
                value={overview}
                onChange={(e) => setOverview(e.target.value)}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                margin="dense"
                label={t('movies.posterUrl', 'Poster URL')}
                type="url"
                fullWidth
                value={posterUrl}
                onChange={(e) => setPosterUrl(e.target.value)}
                helperText={t('movies.posterUrlHelp', 'Leave empty for placeholder image')}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                margin="dense"
                label={t('movies.releaseDate', 'Release Date')}
                type="date"
                fullWidth
                required
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="dense">
                <InputLabel id="rating-label">{t('movies.rating', 'Rating')}</InputLabel>
                <Select
                  labelId="rating-label"
                  value={rating}
                  label={t('movies.rating', 'Rating')}
                  onChange={(e) => setRating(Number(e.target.value))}
                >
                  {[...Array(10)].map((_, i) => {
                    const value = (i + 1) / 2;
                    return (
                      <MenuItem key={value} value={value}>
                        {value.toFixed(1)} ⭐
                      </MenuItem>
                    );
                  })}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <Autocomplete
                multiple
                id="genres-tags"
                options={genreOptions}
                getOptionLabel={(option) => t(`genre.${option.name.toLowerCase()}`, option.name)}
                value={selectedGenres}
                onChange={(_, newValue) => setSelectedGenres(newValue)}
                renderTags={(value, getTagProps) =>
                  value.map((option, index) => (
                    <Chip 
                      label={t(`genre.${option.name.toLowerCase()}`, option.name)} 
                      {...getTagProps({ index })} 
                      key={option.id}
                    />
                  ))
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label={t('movies.genres', 'Genres')}
                    placeholder={t('movies.selectGenres', 'Select genres')}
                    margin="dense"
                  />
                )}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>{t('common.cancel', 'Cancel')}</Button>
          <Button type="submit" variant="contained" color="primary">
            {t('common.add', 'Add')}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default AddMovieForm;