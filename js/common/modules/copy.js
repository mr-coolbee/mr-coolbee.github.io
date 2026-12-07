const timers = new WeakMap();
let status = null;

const announce = (message) => {
    if (!status) {
        status = document.createElement("p");
        status.className = "visually-hidden";
        status.setAttribute("role", "status");
        document.body.append(status);
    }
    status.textContent = message;
};

const legacyCopy = (text) => {
    const returnFocus = document.activeElement;
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.cssText = "position:fixed;top:0;left:0;opacity:0;pointer-events:none";
    document.body.append(field);
    field.select();
    let ok = false;
    try {
        ok = document.execCommand("copy");
    } catch { }
    field.remove();
    returnFocus?.focus?.({ preventScroll: true });
    return ok;
};

export const initCopy = () => {
    document.addEventListener("click", async (event) => {
        const button = event.target.closest("[data-copy]");
        if (!button) return;
        const text = button.dataset.copy;
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            if (!legacyCopy(text)) return;
        }
        announce("已複製");
        button.dataset.copied = "";
        clearTimeout(timers.get(button));
        timers.set(button, setTimeout(() => delete button.dataset.copied, 1600));
    });
};