import { AppBar, Toolbar, Typography, Button, Box, Container, useMediaQuery, useTheme, IconButton, Drawer, List, ListItem, ListItemText } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import MenuIcon from '@mui/icons-material/Menu';
import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';

interface NavigationProps {
  toggleTheme: () => void;
}

const Navigation = ({ toggleTheme }: NavigationProps) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [drawerOpen, setDrawerOpen] = useState(false);
  
  const handleDrawerToggle = () => {
    setDrawerOpen(!drawerOpen);
  };
  
  const navItems = [
    { name: t('app.title'), path: '/movies' },
    { name: 'Home', path: '/' },
    { name: 'Profile', path: '/profile' },
  ];
  
  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
      <Typography variant="h6" sx={{ my: 2 }}>
        {t('app.title')}
      </Typography>
      <List>
        {navItems.map((item) => (
          <ListItem key={item.path} component={RouterLink} to={item.path} sx={{ textAlign: 'center' }}>
            <ListItemText primary={item.name} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
  
  return (
    <AppBar position="static" color="primary" elevation={1}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          {isMobile ? (
            <>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ mr: 2 }}
              >
                <MenuIcon />
              </IconButton>
              <Typography
                variant="h6"
                component={RouterLink}
                to="/"
                sx={{ flexGrow: 1, textDecoration: 'none', color: 'inherit' }}
              >
                {t('app.title')}
              </Typography>
              <Box sx={{ display: 'flex' }}>
                <LanguageSwitcher />
                <ThemeToggle onToggle={toggleTheme} />
              </Box>
              <Drawer
                anchor="left"
                open={drawerOpen}
                onClose={handleDrawerToggle}
                ModalProps={{
                  keepMounted: true, // Better open performance on mobile
                }}
              >
                {drawer}
              </Drawer>
            </>
          ) : (
            <>
              <Typography
                variant="h6"
                component={RouterLink}
                to="/"
                sx={{ textDecoration: 'none', color: 'inherit', mr: 4 }}
              >
                {t('app.title')}
              </Typography>
              <Box sx={{ flexGrow: 1, display: 'flex' }}>
                {navItems.map((item) => (
                  <Button
                    key={item.path}
                    component={RouterLink}
                    to={item.path}
                    sx={{ color: 'white', display: 'block', mx: 1 }}
                  >
                    {item.name}
                  </Button>
                ))}
              </Box>
              <Box sx={{ display: 'flex' }}>
                <LanguageSwitcher />
                <ThemeToggle onToggle={toggleTheme} />
              </Box>
            </>
          )}
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Navigation;