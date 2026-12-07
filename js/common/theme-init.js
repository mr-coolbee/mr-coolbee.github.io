(() => {
    let theme = null;
    try {
        theme = localStorage.getItem("theme-preference");
    } catch { }
    if (theme !== "light" && theme !== "dark") return;
    document.querySelector('meta[name="color-scheme"]').content = theme;
    for (const meta of document.querySelectorAll('meta[name="theme-color"]')) meta.content = theme === "dark" ? "#121419" : "#e4ebf3";
})();