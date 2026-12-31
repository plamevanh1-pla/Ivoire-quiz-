import React, { createContext, useState, useEffect, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const LIGHT_THEME = {
  mode: 'clair',
  orange: '#FF8200',
  vert: '#009A44',
  blanc: '#FFFFFF',
  fond: '#F4F7F5',
  carte: '#FFFFFF',
  texte: '#1E293B',
  sousTexte: '#64748B',
  bordure: '#E2E8F0',
};

export const DARK_THEME = {
  mode: 'sombre',
  orange: '#FF8200',
  vert: '#00B350',
  blanc: '#FFFFFF',
  fond: '#0F172A',
  carte: '#1E293B',
  texte: '#F8FAFC',
  sousTexte: '#94A3B8',
  bordure: '#334155',
};

const ThemeContext = createContext({
  theme: LIGHT_THEME,
  estSombre: false,
  basculerTheme: () => {},
});

export const ThemeProvider = ({ children }: any) => {
  const [estSombre, setEstSombre] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('ivoire_quiz_mode_sombre').then((val) => {
      if (val === 'true') setEstSombre(true);
    });
  }, []);

  const basculerTheme = async () => {
    const nouveau = !estSombre;
    setEstSombre(nouveau);
    await AsyncStorage.setItem('ivoire_quiz_mode_sombre', String(nouveau));
  };

  const theme = estSombre ? DARK_THEME : LIGHT_THEME;

  return (
    <ThemeContext.Provider value={{ theme, estSombre, basculerTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
