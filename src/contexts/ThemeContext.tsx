import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ThemeContextType {
  darkMode: boolean;
  toggleDarkMode: () => void;
  bgClass: string;
  cardBg: string;
  textPrimary: string;
  textSecondary: string;
  borderColor: string;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Load theme preference from localStorage or default to dark mode
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved !== null ? saved === 'true' : true;
  });

  // Save theme preference to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('darkMode', String(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => setDarkMode(!darkMode);

  const getThemeClasses = () => {
    const bgClass = darkMode ? "bg-[#0A0A0A]" : "bg-gray-50";
    const cardBg = darkMode ? "bg-[#1A1A1A]" : "bg-white";
    const textPrimary = darkMode ? "text-white" : "text-gray-900";
    const textSecondary = darkMode ? "text-gray-400" : "text-gray-600";
    const borderColor = darkMode ? "border-gray-800" : "border-gray-200";

    return { bgClass, cardBg, textPrimary, textSecondary, borderColor };
  };

  const value: ThemeContextType = {
    darkMode,
    toggleDarkMode,
    ...getThemeClasses(),
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

