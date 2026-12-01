import { createContext, useContext, useState, useMemo } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children, initial = 'light' })
{
    const [theme, setTheme] = useState(initial);
    const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

    const value = useMemo(() => ({ theme, toggleTheme }), [theme]);
    return (
        <div
            data-theme={theme}
            className={`app-theme-root ${theme === 'dark' ? 'dark' : ''}`}
        >
            <ThemeContext.Provider value={value}>
                {children}
            </ThemeContext.Provider>
        </div>
    );
}

export function useTheme(url)
{
    const ctx = useContext(ThemeContext);
    if (!ctx)
        throw new Error("useTheme should only be used in ThemeProvider");
    return ctx;
}