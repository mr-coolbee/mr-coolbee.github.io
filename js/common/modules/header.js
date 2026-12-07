export const initHeader = () => {
    const header = document.querySelector(".site-header");
    if (!header) return;

    let scrolled = null;
    const update = () => {
        const next = scrollY > 4;
        if (next === scrolled) return;
        scrolled = next;
        header.toggleAttribute("data-scrolled", next);
    };

    update();
    addEventListener("scroll", update, { passive: true });
};
