export const syncRange = (input) => {
    input.style.setProperty("--attr-min", input.min || 0);
    input.style.setProperty("--attr-max", input.max || 100);
    input.style.setProperty("--control-value", input.value);
};

const isRange = (node) => node instanceof HTMLInputElement && node.type === "range";

export const initRanges = () => {
    for (const input of document.querySelectorAll('input[type="range"]')) syncRange(input);
    document.addEventListener("input", (event) => {
        if (isRange(event.target)) syncRange(event.target);
    });
    document.addEventListener("reset", (event) => {
        requestAnimationFrame(() => {
            for (const input of event.target.querySelectorAll('input[type="range"]')) syncRange(input);
        });
    });
};
