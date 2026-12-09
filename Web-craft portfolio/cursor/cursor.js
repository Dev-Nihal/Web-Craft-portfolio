
document.addEventListener("DOMContentLoaded", () => {
    // Only enable the custom cursor on mouse/trackpad devices
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        return;
    }

    const cursor = document.createElement("div");
    cursor.className = "matrix-cursor";

    cursor.innerHTML = `
        <div class="cursor-ring"></div>
        <div class="cursor-dot"></div>
    `;

    document.body.appendChild(cursor);
    document.documentElement.classList.add("has-custom-cursor");

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener("pointermove", (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;

        cursor.classList.add("visible");
    });

    window.addEventListener("blur", () => {
        cursor.classList.remove("visible");
    });

    window.addEventListener("focus", () => {
        cursor.classList.add("visible");
    });

    document.addEventListener("mouseover", (event) => {
        const target = event.target;

        const interactive = target?.closest?.(
            "a, button, input, textarea, select, label"
        );

        cursor.classList.toggle("hovering", Boolean(interactive));
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.25;
        cursorY += (mouseY - cursorY) * 0.25;

        cursor.style.left = `${cursorX}px`;
        cursor.style.top = `${cursorY}px`;

        requestAnimationFrame(animateCursor);
    }

    animateCursor();
});
