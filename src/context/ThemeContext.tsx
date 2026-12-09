import React, { createContext, useContext, useState } from 'react';

type ThemeType = 'dark' | 'light';

interface ThemeContextData {
  theme: ThemeType;
  toggleTheme: () => void;
  colors: {
    background: string;
    cardBackground: string;
    textPrimary: string;
    textSecondary: string;
    accent: string;
    border: string;
  };
}

const darkTheme = {
  background: '#07090e',
  cardBackground: '#111827',
  textPrimary: '#f8fafc',
  textSecondary: '#94a3b8',
  accent: '#38bdf8',
  border: '#1e293b',
};

const lightTheme = {
  background: '#f1f5f9',
  cardBackground: '#ffffff',
  textPrimary: '#0f172a',
  textSecondary: '#64748b',
  accent: '#0284c7',
  border: '#cbd5e1',
};

const ThemeContext = createContext<ThemeContextData>({} as ThemeContextData);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeType>('dark');

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const colors = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);