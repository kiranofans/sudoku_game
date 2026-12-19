
import React, { createContext, useContext, useEffect, useState } from 'react';

export type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    resolvedTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [theme, setTheme] = useState<Theme>('system');
    const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');
    const [themeLoaded, setThemeLoaded] = useState(false);

    // Load saved preference after the initial render
    useEffect(() => {
        const saved = localStorage.getItem('theme');

        if (saved === 'light' || saved === 'dark' || saved === 'system') {
            setTheme(saved);
        }

        setThemeLoaded(true);
    }, []);

    // Apply theme after loading the saved preference
    useEffect(() => {
        if (!themeLoaded) return;

        const root = document.documentElement;
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

        const updateTheme = () => {
            const nextResolved: 'light' | 'dark' =
                theme === 'system'
                    ? (mediaQuery.matches ? 'dark' : 'light')
                    : theme;

            setResolvedTheme(nextResolved);

            root.classList.remove('light-theme', 'dark-theme');
            root.classList.add(`${nextResolved}-theme`);
            root.style.colorScheme = nextResolved;
        };

        updateTheme();
        localStorage.setItem('theme', theme);

        if (theme === 'system') {
            mediaQuery.addEventListener('change', updateTheme);

            return () => {
                mediaQuery.removeEventListener('change', updateTheme);
            };
        }
    }, [theme, themeLoaded]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);

    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }

    return context;
};
