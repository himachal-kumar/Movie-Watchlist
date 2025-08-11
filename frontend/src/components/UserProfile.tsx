import { Avatar, Box, Card, CardContent, Typography, Divider, Chip, Paper, List, ListItem, ListItemIcon, ListItemText, useTheme, Grid, Button } from "@mui/material";
import { useTranslation } from "react-i18next";
import EmailIcon from "@mui/icons-material/Email";
import PersonIcon from "@mui/icons-material/Person";
import MovieIcon from "@mui/icons-material/Movie";
import FavoriteIcon from "@mui/icons-material/Favorite";
import BadgeIcon from "@mui/icons-material/Badge";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { useAppSelector } from "../store/store";
import { format } from "date-fns";

type Props = {
  data: User;
};

function UserProfile(props: Props) {
  const { name, email, role, image } = props.data;
  const { t } = useTranslation();
  const theme = useTheme();
  const { watchlist } = useAppSelector((state) => state.movies);
  
  // Favorite genres based on watchlist
  const favoriteGenres = watchlist.length > 0 
    ? watchlist
        .flatMap(movie => movie.genres)
        .reduce((acc: {[key: string]: number}, genre) => {
          acc[genre.name] = (acc[genre.name] || 0) + 1;
          return acc;
        }, {})
    : {};
    
  const topGenres = Object.entries(favoriteGenres)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([name]) => name);
  
  // Since createdAt is not available in the User type, we'll use a placeholder
  const formattedDate = t('profile.notAvailable', 'Not available');

  return (
    <Box>
      <Card sx={{ maxWidth: 900, mx: "auto", mt: 5, mb: 3, boxShadow: 3 }}>
        <CardContent>
          <Grid container spacing={3}>
            {/* User Basic Info */}
            <Grid item xs={12} md={4} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Avatar alt={name} sx={{ width: 120, height: 120, mb: 2, boxShadow: 3 }}>
                {image && (
                  <Box
                    component="img"
                    src={image}
                    sx={{ width: 120, height: 120 }}
                  />
                )}
              </Avatar>
              <Typography variant="h5" fontWeight="bold" align="center">
                {name}
              </Typography>
              <Typography
                textTransform="lowercase"
                variant="subtitle1"
                component="div"
                align="center"
                color="text.secondary"
                sx={{ mb: 2 }}
              >
                ({role})
              </Typography>
              <Chip 
                label={t('profile.memberSince', 'Member since: ') + formattedDate} 
                icon={<CalendarTodayIcon />} 
                variant="outlined" 
                sx={{ mt: 1 }} 
              />
            </Grid>

            {/* User Details */}
            <Grid item xs={12} md={8}>
              <Typography variant="h6" gutterBottom>
                {t('profile.personalInfo', 'Personal Information')}
              </Typography>
              
              <Paper elevation={1} sx={{ p: 2, mb: 3 }}>
                <List disablePadding>
                  <ListItem>
                    <ListItemIcon>
                      <PersonIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary={t('profile.fullName', 'Full Name')} 
                      secondary={name} 
                    />
                  </ListItem>
                  
                  <ListItem>
                    <ListItemIcon>
                      <EmailIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary={t('profile.email', 'Email Address')} 
                      secondary={email} 
                    />
                  </ListItem>
                  
                  <ListItem>
                    <ListItemIcon>
                      <BadgeIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary={t('profile.accountType', 'Account Type')} 
                      secondary={t(`profile.role.${role.toLowerCase()}`, role)} 
                    />
                  </ListItem>
                </List>
              </Paper>
              
              <Typography variant="h6" gutterBottom>
                {t('profile.moviePreferences')}
              </Typography>
              
              <Paper elevation={1} sx={{ p: 2 }}>
                <List disablePadding>
                  <ListItem>
                    <ListItemIcon>
                      <MovieIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary={t('profile.moviesInWatchlist')} 
                      secondary={watchlist.length} 
                    />
                  </ListItem>
                  
                  <ListItem>
                    <ListItemIcon>
                      <FavoriteIcon color="primary" />
                    </ListItemIcon>
                    <ListItemText 
                      primary={t('profile.favoriteGenres')} 
                      secondary={
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1 }}>
                          {topGenres.length > 0 ? (
                            topGenres.map((genre) => (
                              <Chip 
                                key={genre} 
                                label={t(`genre.${genre.toLowerCase()}`, genre)} 
                                size="small" 
                                color="primary" 
                                variant="outlined"
                              />
                            ))
                          ) : (
                            <Typography variant="body2" color="text.secondary">
                              {t('profile.noFavorites')}
                            </Typography>
                          )}
                        </Box>
                      } 
                    />
                  </ListItem>
                </List>
              </Paper>
            </Grid>
          </Grid>
        </CardContent>
      </Card>
    </Box>
  );
}

export default UserProfile;
