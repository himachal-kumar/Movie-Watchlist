import { Box, Typography, Container, Grid, Card, CardMedia, CardContent, Button, Paper, useTheme, Chip, Stack, Divider, AppBar, Toolbar, useMediaQuery } from "@mui/material";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useGetMoviesQuery } from "../services/movieApi";
import { useLogoutMutation } from "../services/api";
import { Skeleton } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import StarIcon from "@mui/icons-material/Star";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import LogoutIcon from "@mui/icons-material/Logout";
import LocalMoviesIcon from "@mui/icons-material/LocalMovies";
import LiveTvIcon from "@mui/icons-material/LiveTv";
import { motion } from "framer-motion";

const Home = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { data: movies, isLoading } = useGetMoviesQuery();
  const [logout] = useLogoutMutation();
  
  // Get featured movies (top 3 by rating)
  const featuredMovies = movies ? [...movies].sort((a, b) => b.vote_average - a.vote_average).slice(0, 3) : [];
  
  // Get trending movies (random selection of 4)
  const trendingMovies = movies ? [...movies]
    .sort(() => 0.5 - Math.random())
    .slice(0, 4) : [];
  
  const handleMovieClick = (id: string) => {
    navigate(`/movies/${id}`);
  };
  
  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };
  
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100 }
    }
  };

  const cardVariants = {
    hidden: { scale: 0.8, opacity: 0 },
    visible: { 
      scale: 1, 
      opacity: 1,
      transition: { type: "spring" as const, stiffness: 100 }
    },
    hover: { 
      scale: 1.05, 
      boxShadow: "0px 10px 30px rgba(0, 0, 0, 0.2)",
      transition: { type: "spring" as const, stiffness: 400 }
    }
  };

  return (
    <Box sx={{ pb: 6, overflow: 'hidden' }}>
      {/* Logout Button */}
      <motion.div
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100 }}
        style={{ position: 'fixed', top: 70, right: 20, zIndex: 1000 }}
      >
        <Button
          variant="contained"
          color="primary"
          startIcon={<LogoutIcon />}
          onClick={handleLogout}
          sx={{ boxShadow: 3 }}
        >
          {t('common.logout', 'Logout')}
        </Button>
      </motion.div>

      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{
          bgcolor: theme.palette.primary.main,
          color: 'white',
          py: 1,
          textAlign: 'center',
          mb: 2
        }}>
          <Typography variant="body1">
            {t('home.welcome', 'Welcome to our Movie Platform!')}
          </Typography>
        </Box>
      </motion.div>

      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <Paper 
          sx={{
            position: 'relative',
            backgroundColor: 'grey.800',
            color: '#fff',
            mb: 4,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            backgroundImage: featuredMovies[0] ? `url(${featuredMovies[0].poster_path})` : 'none',
            height: { xs: '60vh', md: '75vh' },
            display: 'flex',
            alignItems: 'flex-end',
            borderRadius: '0 0 20px 20px',
            overflow: 'hidden'
          }}
        >
          {/* Overlay */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              bottom: 0,
              right: 0,
              left: 0,
              backgroundColor: 'rgba(0,0,0,.5)',
            }}
          />
          <Container maxWidth="lg" sx={{ position: 'relative', py: 6 }}>
            {isLoading ? (
              <Box>
                <Skeleton variant="text" width="60%" height={60} sx={{ bgcolor: 'grey.700' }} />
                <Skeleton variant="text" width="80%" height={30} sx={{ bgcolor: 'grey.700', mt: 2 }} />
                <Skeleton variant="rectangular" width={120} height={40} sx={{ bgcolor: 'grey.700', mt: 2 }} />
              </Box>
            ) : featuredMovies[0] ? (
              <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
              >
                <motion.div variants={itemVariants}>
                  <Typography component="h1" variant="h2" color="inherit" gutterBottom fontWeight="bold">
                    {featuredMovies[0].title}
                  </Typography>
                </motion.div>
                
                <motion.div variants={itemVariants}>
                  <Typography variant="h5" color="inherit" paragraph sx={{ maxWidth: { xs: '100%', md: '60%' } }}>
                    {featuredMovies[0].overview.substring(0, 150)}...
                  </Typography>
                </motion.div>
                
                <motion.div variants={itemVariants}>
                  <Stack direction="row" spacing={1} sx={{ mb: 3, flexWrap: 'wrap', gap: 1 }}>
                    {featuredMovies[0].genres.slice(0, 3).map((genre) => (
                      <Chip 
                        key={genre.id} 
                        label={t(`genre.${genre.name.toLowerCase()}`, genre.name)} 
                        size="small" 
                        sx={{ bgcolor: 'rgba(255,255,255,0.2)' }} 
                      />
                    ))}
                    <Chip 
                      icon={<StarIcon fontSize="small" />} 
                      label={featuredMovies[0].vote_average.toFixed(1)} 
                      size="small" 
                      sx={{ bgcolor: 'rgba(255,255,255,0.2)' }} 
                    />
                  </Stack>
                </motion.div>
                
                <motion.div variants={itemVariants}>
                  <Button 
                    variant="contained" 
                    color="primary" 
                    size="large"
                    startIcon={<PlayArrowIcon />}
                    onClick={() => handleMovieClick(String(featuredMovies[0].id))}
                    sx={{ 
                      px: 3, 
                      py: 1.5, 
                      borderRadius: '30px',
                      boxShadow: '0 8px 16px rgba(0,0,0,0.3)'
                    }}
                  >
                    {t('home.watchNow', 'Watch Now')}
                  </Button>
                </motion.div>
              </motion.div>
            ) : null}
          </Container>
        </Paper>
      </motion.div>

      <Container maxWidth="lg">
        {/* Quick Access Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Box sx={{ mb: 6, mt: 2 }}>
            <Paper 
              elevation={3} 
              sx={{ 
                p: 3, 
                borderRadius: 4,
                background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
              }}
            >
              <Typography variant="h5" gutterBottom color="white" fontWeight="bold" textAlign="center">
                {t('home.quickAccess', 'Quick Access')}
              </Typography>
              
              <Grid container spacing={2} sx={{ mt: 2 }}>
                <Grid item xs={6} md={3}>
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Paper 
                      sx={{ 
                        p: 2, 
                        textAlign: 'center', 
                        height: '100%',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      onClick={() => navigate('/movies')}
                    >
                      <LocalMoviesIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                      <Typography variant="body1">{t('home.allMovies', 'All Movies')}</Typography>
                    </Paper>
                  </motion.div>
                </Grid>
                <Grid item xs={6} md={3}>
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Paper 
                      sx={{ 
                        p: 2, 
                        textAlign: 'center', 
                        height: '100%',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      onClick={() => navigate('/profile')}
                    >
                      <LiveTvIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                      <Typography variant="body1">{t('home.myWatchlist', 'My Watchlist')}</Typography>
                    </Paper>
                  </motion.div>
                </Grid>
                <Grid item xs={6} md={3}>
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Paper 
                      sx={{ 
                        p: 2, 
                        textAlign: 'center', 
                        height: '100%',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      onClick={() => featuredMovies[0] && handleMovieClick(String(featuredMovies[0].id))}
                    >
                      <StarIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                      <Typography variant="body1">{t('home.topRated', 'Top Rated')}</Typography>
                    </Paper>
                  </motion.div>
                </Grid>
                <Grid item xs={6} md={3}>
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Paper 
                      sx={{ 
                        p: 2, 
                        textAlign: 'center', 
                        height: '100%',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                      onClick={() => trendingMovies[0] && handleMovieClick(String(trendingMovies[0].id))}
                    >
                      <TrendingUpIcon color="primary" sx={{ fontSize: 40, mb: 1 }} />
                      <Typography variant="body1">{t('home.trending', 'Trending')}</Typography>
                    </Paper>
                  </motion.div>
                </Grid>
              </Grid>
            </Paper>
          </Box>
        </motion.div>

        {/* Featured Movies Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <Box sx={{ mb: 6 }}>
            <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <StarIcon color="primary" sx={{ mr: 1 }} />
              {t('home.featuredMovies', 'Featured Movies')}
            </Typography>
            <Divider sx={{ mb: 3 }} />
            
            <Grid container spacing={3}>
              {isLoading ? (
                Array.from(new Array(3)).map((_, index) => (
                  <Grid item xs={12} sm={6} md={4} key={index}>
                    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <Skeleton variant="rectangular" height={200} />
                      <CardContent>
                        <Skeleton variant="text" height={30} />
                        <Skeleton variant="text" height={20} width="60%" />
                      </CardContent>
                    </Card>
                  </Grid>
                ))
              ) : (
                featuredMovies.map((movie, index) => (
                  <Grid item xs={12} sm={6} md={4} key={movie.id}>
                    <motion.div
                      variants={cardVariants}
                      initial="hidden"
                      animate="visible"
                      whileHover="hover"
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card 
                        sx={{ 
                          height: '100%', 
                          display: 'flex', 
                          flexDirection: 'column',
                          borderRadius: 2,
                          overflow: 'hidden',
                          boxShadow: 3
                        }}
                        onClick={() => handleMovieClick(String(movie.id))}
                      >
                        <CardMedia
                          component="img"
                          height="200"
                          image={movie.poster_path}
                          alt={movie.title}
                        />
                        <CardContent>
                          <Typography gutterBottom variant="h6" component="div">
                            {movie.title}
                          </Typography>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography variant="body2" color="text.secondary">
                              {new Date(movie.release_date).getFullYear()}
                            </Typography>
                            <Chip 
                              icon={<StarIcon fontSize="small" />} 
                              label={movie.vote_average.toFixed(1)} 
                              size="small" 
                              color="primary" 
                              variant="outlined"
                            />
                          </Box>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Grid>
                ))
              )}
            </Grid>
          </Box>
        </motion.div>

        {/* Trending Now Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Box sx={{ mb: 4 }}>
            <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
              <TrendingUpIcon color="primary" sx={{ mr: 1 }} />
              {t('home.trendingNow', 'Trending Now')}
            </Typography>
            <Divider sx={{ mb: 3 }} />
            
            <Grid container spacing={2}>
              {isLoading ? (
                Array.from(new Array(4)).map((_, index) => (
                  <Grid item xs={6} sm={3} key={index}>
                    <Card>
                      <Skeleton variant="rectangular" height={150} />
                      <CardContent>
                        <Skeleton variant="text" height={20} />
                      </CardContent>
                    </Card>
                  </Grid>
                ))
              ) : (
                trendingMovies.map((movie, index) => (
                  <Grid item xs={6} sm={3} key={movie.id}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.7 + (index * 0.1) }}
                      whileHover={{ 
                        scale: 1.1,
                        transition: { type: "spring", stiffness: 400 }
                      }}
                    >
                      <Card 
                        sx={{ 
                          borderRadius: 2,
                          overflow: 'hidden',
                          boxShadow: 2
                        }}
                        onClick={() => handleMovieClick(String(movie.id))}
                      >
                        <CardMedia
                          component="img"
                          height="150"
                          image={movie.poster_path}
                          alt={movie.title}
                        />
                        <CardContent sx={{ py: 1 }}>
                          <Typography variant="body2" noWrap>
                            {movie.title}
                          </Typography>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </Grid>
                ))
              )}
            </Grid>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
};

export default Home;
