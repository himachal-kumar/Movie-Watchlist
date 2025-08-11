import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { IconButton, Menu, MenuItem, Tooltip } from '@mui/material';
import TranslateIcon from '@mui/icons-material/Translate';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  
  const handleMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  
  const handleClose = () => {
    setAnchorEl(null);
  };
  
  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem('i18nextLng', lng);
    handleClose();
  };
  
  return (
    <>
      <Tooltip title="Change Language">
        <IconButton
          color="inherit"
          aria-label="change language"
          onClick={handleMenu}
        >
          <TranslateIcon />
        </IconButton>
      </Tooltip>
      <Menu
        id="language-menu"
        anchorEl={anchorEl}
        keepMounted
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        <MenuItem 
          onClick={() => changeLanguage('en')} 
          selected={i18n.language === 'en'}
        >
          English
        </MenuItem>
        <MenuItem 
          onClick={() => changeLanguage('es')} 
          selected={i18n.language === 'es'}
        >
          Español
        </MenuItem>
        <MenuItem 
          onClick={() => changeLanguage('hi')} 
          selected={i18n.language === 'hi'}
        >
          हिन्दी
        </MenuItem>
        <MenuItem 
          onClick={() => changeLanguage('ur')} 
          selected={i18n.language === 'ur'}
        >
          اردو
        </MenuItem>
      </Menu>
    </>
  );
};

export default LanguageSwitcher;