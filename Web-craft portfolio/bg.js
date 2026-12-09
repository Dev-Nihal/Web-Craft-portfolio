const canvas = document.getElementById('bg-canvas');

if (canvas) {
    const ctx = canvas.getContext('2d');

    let width, height, cx, cy;

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        cx = width / 2;
        cy = height / 2;
    }

    window.addEventListener('resize', resize);
    resize();

    let mouseX = cx;
    let mouseY = cy;

    let targetX = cx;
    let targetY = cy;

    window.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
    });

    const colors = [
        'rgba(117, 214, 161, 0.25)',
        'rgba(40, 107, 73, 0.28)',
        'rgba(27, 83, 56, 0.25)',
        'rgba(75, 160, 111, 0.18)'
    ];

    const arcCount = 9;
    const arcs = [];

    for (let i = 0; i < arcCount; i++) {
        arcs.push({
            baseRadius: 120 + i * 22,
            thickness: 1.5 + Math.random() * 1.5,
            startAngle: Math.random() * Math.PI * 2,
            arcLength: Math.PI / 2 + Math.random() * Math.PI,
            speed: (Math.random() - 0.5) * 0.0015,
            color: colors[i % colors.length],
            followStrength: 0.02 + Math.random() * 0.025,
            wobble: 5 + Math.random() * 8
        });
    }

    let time = 0;

    const reduceMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    ).matches;

    function animate() {
        time += 1;

        mouseX += (targetX - mouseX) * 0.015;
        mouseY += (targetY - mouseY) * 0.015;

        const offsetX = (mouseX - cx) * 0.13;
        const offsetY = (mouseY - cy) * 0.13;

        ctx.clearRect(0, 0, width, height);

        const gradient = ctx.createRadialGradient(
            cx + offsetX,
            cy + offsetY,
            50,
            cx + offsetX,
            cy + offsetY,
            500
        );

        gradient.addColorStop(0, 'rgba(30, 100, 65, 0.12)');
        gradient.addColorStop(1, 'rgba(7, 27, 21, 0)');

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        arcs.forEach((arc) => {
            if (!reduceMotion) {
                arc.startAngle += arc.speed;
            }

            const ringOffsetX =
                offsetX * arc.followStrength * 10;

            const ringOffsetY =
                offsetY * arc.followStrength * 10;

            const wobbleR =
                arc.baseRadius +
                Math.sin(time * 0.004 + arc.baseRadius) *
                arc.wobble;

            ctx.beginPath();

            ctx.arc(
                cx + ringOffsetX,
                cy + ringOffsetY,
                wobbleR,
                arc.startAngle,
                arc.startAngle + arc.arcLength
            );

            ctx.strokeStyle = arc.color;
            ctx.lineWidth = arc.thickness;
            ctx.lineCap = 'round';

            ctx.shadowColor = arc.color;
            ctx.shadowBlur = 8;

            ctx.stroke();
        });

        ctx.shadowBlur = 0;

        if (!reduceMotion) {
            requestAnimationFrame(animate);
        }
    }

    animate();
}