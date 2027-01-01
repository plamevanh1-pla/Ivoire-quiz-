 import React, { createContext, useState, useEffect, useContext } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ThemeChoice = 'clair' | 'sombre' | 'systeme';

export const LIGHT_THEME = {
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
  choixTheme: 'systeme' as ThemeChoice,
  changerTheme: (_c: ThemeChoice) => {},
});

export const ThemeProvider = ({ children }: any) => {
  const systemScheme = useColorScheme();
  const [choixTheme, setChoixTheme] = useState<ThemeChoice>('systeme');

  useEffect(() => {
    AsyncStorage.getItem('iq_theme_choice').then((val) => {
      if (val === 'clair' || val === 'sombre' || val === 'systeme') {
        setChoixTheme(val);
      }
    });
  }, []);

  const changerTheme = async (nouveau: ThemeChoice) => {
    setChoixTheme(nouveau);
    await AsyncStorage.setItem('iq_theme_choice', nouveau);
  };

  const estSombre =
    choixTheme === 'sombre' || (choixTheme === 'systeme' && systemScheme === 'dark');
  const theme = estSombre ? DARK_THEME : LIGHT_THEME;

  return (
    <ThemeContext.Provider value={{ theme, choixTheme, changerTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
