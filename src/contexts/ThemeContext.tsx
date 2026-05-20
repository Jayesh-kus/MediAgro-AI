import { createContext, useContext, useEffect, useState } from 'react';

interface ThemeContextType {
  isDark: boolean;
  toggleTheme: (position?: { x: number; y: number }) => void;
  isAnimating: boolean;
  triggerPosition: { x: number; y: number } | null;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [triggerPosition, setTriggerPosition] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = (position?: { x: number; y: number }) => {
    if (position) {
      setTriggerPosition(position);
    }
    setIsAnimating(true);
    
    // Start the animation
    setTimeout(() => {
      setIsDark(!isDark);
      if (!isDark) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
      }
      
      // End animation after transition completes
      setTimeout(() => {
        setIsAnimating(false);
        setTriggerPosition(null);
      }, 600);
    }, 50);
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme, isAnimating, triggerPosition }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
}
