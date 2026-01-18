import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [theme, setThemeState] = useState(() => {
        // Get theme from localStorage or default to 'light'
        const savedTheme = localStorage.getItem('melodyverse-theme');
        return savedTheme || 'light';
    });

    useEffect(() => {
        // Load the appropriate theme CSS file
        const loadThemeCSS = (themeName) => {
            // Remove existing theme stylesheets
            const existingThemeLinks = document.querySelectorAll('link[data-theme-css]');
            existingThemeLinks.forEach(link => link.remove());

            // Add new theme stylesheet
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = `/src/themes/${themeName}.css`;
            link.setAttribute('data-theme-css', themeName);
            document.head.appendChild(link);
        };

        loadThemeCSS(theme);

        // Save theme preference to localStorage
        localStorage.setItem('melodyverse-theme', theme);
    }, [theme]);

    const setTheme = (newTheme) => {
        setThemeState(newTheme);
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};
