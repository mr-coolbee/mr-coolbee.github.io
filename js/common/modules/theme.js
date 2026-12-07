const STORAGE_KEY = "theme-preference";
const BAR_COLORS = { light: "#e4ebf3", dark: "#121419" };

const schemeMeta = document.querySelector('meta[name="color-scheme"]');
const colorMetas = document.querySelectorAll('meta[name="theme-color"]');
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const isTheme = (value) => value === "light" || value === "dark";
const systemTheme = () => (systemDark.matches ? "dark" : "light");

const readStored = () => {
    try {
        const value = localStorage.getItem(STORAGE_KEY);
        return isTheme(value) ? value : null;
    } catch {
        return null;
    }
};

const writeStored = (value) => {
    try {
        if (value) localStorage.setItem(STORAGE_KEY, value);
        else localStorage.removeItem(STORAGE_KEY);
    } catch { }
};

export const initTheme = () => {
    const toggle = document.getElementById("themeToggle");
    let stored = readStored();
    const rendered = () => stored ?? systemTheme();

    const sync = () => {
        const theme = rendered();
        for (const meta of colorMetas) meta.content = BAR_COLORS[stored ? theme : meta.media.includes("dark") ? "dark" : "light"];
    };

    const apply = () => {
        if (schemeMeta) schemeMeta.content = stored ?? "light dark";
        sync();
    };

    sync();

    toggle?.addEventListener("click", () => {
        const target = rendered() === "dark" ? "light" : "dark";
        stored = target === systemTheme() ? null : target;
        writeStored(stored);
        if (!document.startViewTransition || reducedMotion.matches) apply();
        else document.startViewTransition(apply).ready.catch(() => { });
    });

    const reload = () => {
        stored = readStored();
        apply();
    };

    systemDark.addEventListener("change", sync);
    addEventListener("storage", (event) => {
        if (event.key === STORAGE_KEY || event.key === null) reload();
    });
    addEventListener("pageshow", (event) => {
        if (event.persisted) reload();
    });
};
