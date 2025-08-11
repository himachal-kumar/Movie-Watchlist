import { Card, CardContent, CardMedia, Typography, IconButton, Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Movie } from '../types/movie';
import { Link } from 'react-router-dom';
import BookmarkAddIcon from '@mui/icons-material/BookmarkAdd';
import BookmarkRemoveIcon from '@mui/icons-material/BookmarkRemove';
import { useAppDispatch, useAppSelector } from '../store/store';
import { addToWatchlist, removeFromWatchlist } from '../store/reducers/movieReducer';

interface MovieCardProps {
  movie: Movie;
  isInWatchlist?: boolean;
}

const MovieCard = ({ movie, isInWatchlist = false }: MovieCardProps) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  
  const handleAddToWatchlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToWatchlist(movie));
  };

  const handleRemoveFromWatchlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(removeFromWatchlist(movie.id));
  };

  return (
    <Card 
      sx={{ 
        maxWidth: 345, 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        transition: 'transform 0.3s',
        '&:hover': {
          transform: 'scale(1.03)',
        },
      }}
    >
      <Link to={`/movies/${movie.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}>
        <CardMedia
          component="img"
          height="194"
          image={movie.poster_path}
          alt={movie.title}
        />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography gutterBottom variant="h5" component="div" noWrap>
            {movie.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ 
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
          }}>
            {movie.overview}
          </Typography>
          <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {movie.genres.slice(0, 3).map((genre) => (
              <Typography 
                key={genre.id} 
                variant="caption" 
                sx={{ 
                  bgcolor: 'primary.main', 
                  color: 'white', 
                  px: 1, 
                  py: 0.5, 
                  borderRadius: 1,
                  display: 'inline-block'
                }}
              >
                {t(`genre.${genre.name.toLowerCase()}`, genre.name)}
              </Typography>
            ))}
          </Box>
        </CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 1 }}>
          <Typography variant="body2" color="text.secondary">
            {new Date(movie.release_date).getFullYear()}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            ⭐ {movie.vote_average.toFixed(1)}
          </Typography>
          {isInWatchlist ? (
            <IconButton 
              onClick={handleRemoveFromWatchlist} 
              color="primary" 
              aria-label={t('movies.remove')}
              title={t('movies.remove')}
            >
              <BookmarkRemoveIcon />
            </IconButton>
          ) : (
            <IconButton 
              onClick={handleAddToWatchlist} 
              color="primary" 
              aria-label={t('movies.add')}
              title={t('movies.add')}
            >
              <BookmarkAddIcon />
            </IconButton>
          )}
        </Box>
      </Link>
    </Card>
  );
};

export default MovieCard;