import { useState, useEffect } from 'react';
import { IconButton, useTheme, Tooltip } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import { useTranslation } from 'react-i18next';

interface ThemeToggleProps {
  onToggle: () => void;
}

const ThemeToggle = ({ onToggle }: ThemeToggleProps) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const isDarkMode = theme.palette.mode === 'dark';
  
  return (
    <Tooltip title={isDarkMode ? t('app.theme.light') : t('app.theme.dark')}>
      <IconButton onClick={onToggle} color="inherit">
        {isDarkMode ? <Brightness7Icon /> : <Brightness4Icon />}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggle;