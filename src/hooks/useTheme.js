import { useCallback, useEffect, useState } from "react";

/**
 * Theme management.
 *
 * - Light is the default for first-time visitors; dark is one click away.
 * - A saved choice (localStorage THEME_STORAGE_KEY) always wins.
 * - index.html applies the theme to <html data-theme> before first paint, so
 *   there is no flash. This hook reads that attribute and keeps it in sync.
 */
// v2 key: earlier versions saved the old dark default automatically, which was never a real visitor choice
export const THEME_STORAGE_KEY = "jt-theme-choice";
export const DEFAULT_THEME = "light";
const THEMES = ["light", "dark"];
const META_COLORS = { light: "#f8f9fc", dark: "#081426" };
let transitionTimer;

const readInitialTheme = () => {
    if (typeof document === "undefined") return DEFAULT_THEME;
    const attr = document.documentElement.getAttribute("data-theme");
    return THEMES.includes(attr) ? attr : DEFAULT_THEME;
};

const applyTheme = (theme) => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", META_COLORS[theme]);
};

export default function useTheme() {
    const [theme, setTheme] = useState(readInitialTheme);
    // Only persist once the visitor has actually chosen; first-time visitors keep the default
    const [chosen, setChosen] = useState(false);

    useEffect(() => {
        applyTheme(theme);
        if (!chosen) return;
        try {
            localStorage.setItem(THEME_STORAGE_KEY, theme);
        } catch {
            /* storage unavailable (private mode etc.) — the theme still applies for this visit */
        }
    }, [theme, chosen]);

    const toggleTheme = useCallback(() => {
        const root = document.documentElement;
        root.classList.add("theme-transition");
        window.clearTimeout(transitionTimer);
        transitionTimer = window.setTimeout(() => root.classList.remove("theme-transition"), 350);
        setChosen(true);
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    }, []);

    return { theme, toggleTheme, isDark: theme === "dark" };
}
