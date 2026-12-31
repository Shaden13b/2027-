
// ==========================================
// 1. CANVAS SETUP
// ==========================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let width;
let height;
let dpr;

let stars = [];
let galaxies = [];
let rockets = [];
let particles = [];
let shootingStars = [];

const colors = [
    "#ffffff",
    "#a8c7ff",
    "#b69cff",
    "#ffb6d9",
    "#ffd98e",
    "#83eaff",
    "#d9a7ff",
    "#ff9cbd"
];


// ==========================================
// 2. RESIZE FOR IPHONE
// ==========================================

function resizeCanvas() {

    dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createStars();
    createGalaxies();
}

window.addEventListener("resize", resizeCanvas);


// ==========================================
// 3. MOVING STARS
// ==========================================

function createStars() {

    stars = [];

    for (let i = 0; i < 260; i++) {

        stars.push({

            x: Math.random() * width,
            y: Math.random() * height,

            size: Math.random() * 1.7 + 0.3,

            opacity: Math.random(),

            speed: Math.random() * 0.012 + 0.003,

            direction: Math.random() > 0.5 ? 1 : -1,

            moveX: (Math.random() - 0.5) * 0.12,
            moveY: (Math.random() - 0.5) * 0.12

        });

    }
}


// ==========================================
// 4. DRAW AND MOVE STARS
// ==========================================

function drawStars() {

    stars.forEach(star => {

        // Stars move slowly through space

        star.x += star.moveX;
        star.y += star.moveY;

        // Wrap stars around screen

        if (star.x < 0) star.x = width;
        if (star.x > width) star.x = 0;

        if (star.y < 0) star.y = height;
        if (star.y > height) star.y = 0;

        // Twinkling effect

        star.opacity += star.speed * star.direction;

        if (star.opacity >= 1 || star.opacity <= 0.15) {
            star.direction *= -1;
        }

        ctx.save();

        ctx.globalAlpha = star.opacity;

        ctx.fillStyle = "#e6edff";

        ctx.shadowBlur = star.size * 9;
        ctx.shadowColor = "#a8c7ff";

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        // Larger glowing stars

        if (star.size > 1.5) {

            ctx.strokeStyle = "#dce7ff";
            ctx.lineWidth = 0.6;

            ctx.beginPath();

            ctx.moveTo(star.x - 5, star.y);
            ctx.lineTo(star.x + 5, star.y);

            ctx.moveTo(star.x, star.y - 5);
            ctx.lineTo(star.x, star.y + 5);

            ctx.stroke();

        }

        ctx.restore();

    });

}


// ==========================================
// 5. SHOOTING STARS
// ==========================================

function createShootingStar() {

    shootingStars.push({

        x: Math.random() * width,

        y: Math.random() * height * 0.5,

        vx: 5 + Math.random() * 3,

        vy: 2 + Math.random() * 2,

        alpha: 1,

        length: 80 + Math.random() * 60

    });

}


function drawShootingStars() {

    for (let i = shootingStars.length - 1; i >= 0; i--) {

        const s = shootingStars[i];

        s.x += s.vx;
        s.y += s.vy;

        s.alpha -= 0.012;

        const gradient = ctx.createLinearGradient(
            s.x - s.vx * s.length / 8,
            s.y - s.vy * s.length / 8,
            s.x,
            s.y
        );

        gradient.addColorStop(0, "rgba(180,200,255,0)");
        gradient.addColorStop(1, "rgba(255,255,255,0.9)");

        ctx.save();

        ctx.globalAlpha = Math.max(0, s.alpha);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;

        ctx.beginPath();

        ctx.moveTo(
            s.x - s.vx * s.length / 8,
            s.y - s.vy * s.length / 8
        );

        ctx.lineTo(s.x, s.y);

        ctx.stroke();

        ctx.restore();

        if (s.alpha <= 0) {
            shootingStars.splice(i, 1);
        }

    }

}


// ==========================================
// 6. CREATE SPIRAL GALAXIES
// ==========================================

function createGalaxies() {

    galaxies = [];

    const positions = [

        {
            x: width * 0.13,
            y: height * 0.22,
            size: Math.min(width * 0.20, 100),
            rotation: 0
        },

        {
            x: width * 0.88,
            y: height * 0.78,
            size: Math.min(width * 0.22, 115),
            rotation: 1
        },

        {
            x: width * 0.85,
            y: height * 0.15,
            size: Math.min(width * 0.13, 65),
            rotation: 2
        }

    ];

    positions.forEach(galaxy => {

        const points = [];

        for (let i = 0; i < 450; i++) {

            const arm = i % 3;

            const angle =
                (i / 450) * Math.PI * 5 +
                arm * Math.PI * 2 / 3;

            const distance = Math.random() * 0.9;

            points.push({

                x: Math.cos(angle) * distance,
                y: Math.sin(angle) * distance * 0.55,

                size: Math.random() * 1.4 + 0.3,

                opacity: Math.random() * 0.6 + 0.2

            });

        }

        galaxies.push({
            ...galaxy,
            points: points
        });

    });

}


// ==========================================
// 7. DRAW ROTATING GALAXIES
// ==========================================

function drawGalaxies(time) {

    galaxies.forEach(galaxy => {

        ctx.save();

        ctx.translate(galaxy.x, galaxy.y);

        ctx.rotate(
            galaxy.rotation + time * 0.000025
        );

        const glow = ctx.createRadialGradient(
            0, 0, 0,
            0, 0, galaxy.size
        );

        glow.addColorStop(0, "rgba(220,215,255,0.35)");
        glow.addColorStop(0.3, "rgba(110,130,255,0.18)");
        glow.addColorStop(0.7, "rgba(90,70,180,0.08)");
        glow.addColorStop(1, "rgba(30,30,90,0)");

        ctx.fillStyle = glow;

        ctx.beginPath();

        ctx.arc(
            0, 0,
            galaxy.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        galaxy.points.forEach(point => {

            ctx.globalAlpha = point.opacity;

            ctx.fillStyle = "#dce4ff";

            ctx.shadowBlur = 7;
            ctx.shadowColor = "#9baaff";

            ctx.beginPath();

            ctx.arc(
                point.x * galaxy.size,
                point.y * galaxy.size,
                point.size,
                0,
                Math.PI * 2
            );

            ctx.fill();

        });

        ctx.restore();

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

}


// ==========================================
// 8. LAUNCH FIREWORK ROCKET
// ==========================================

function launchFirework(x, y) {

    if (rockets.length >= 8) return;

    const startX =
        x + (Math.random() - 0.5) * width * 0.35;

    const startY = height + 10;

    const distance = startY - y;

    rockets.push({

        x: startX,
        y: startY,

        startX: startX,
        startY: startY,

        targetX: x,
        targetY: y,

        progress: 0,

        duration: Math.max(22, distance / 9),

        color: colors[
            Math.floor(Math.random() * colors.length)
        ],

        trail: []

    });

}


// ==========================================
// 9. DRAW ROCKETS AND TRAILS
// ==========================================

function drawRockets() {

    for (let i = rockets.length - 1; i >= 0; i--) {

        const r = rockets[i];

        r.progress += 1 / r.duration;

        const t = Math.min(r.progress, 1);

        // Smooth rocket movement

        const ease = 1 - Math.pow(1 - t, 2);

        r.x = r.startX +
            (r.targetX - r.startX) * ease;

        r.y = r.startY +
            (r.targetY - r.startY) * ease;

        r.trail.push({
            x: r.x,
            y: r.y
        });

        if (r.trail.length > 12) {
            r.trail.shift();
        }

        // Glowing rocket trail

        for (let j = 1; j < r.trail.length; j++) {

            const previous = r.trail[j - 1];
            const current = r.trail[j];

            ctx.beginPath();

            ctx.moveTo(previous.x, previous.y);
            ctx.lineTo(current.x, current.y);

            ctx.strokeStyle = r.color;

            ctx.globalAlpha = j / r.trail.length * 0.7;

            ctx.lineWidth = j / r.trail.length * 3;

            ctx.shadowBlur = 12;
            ctx.shadowColor = r.color;

            ctx.stroke();

        }

        // Bright rocket head

        ctx.globalAlpha = 1;

        ctx.fillStyle = "#ffffff";

        ctx.shadowBlur = 20;
        ctx.shadowColor = r.color;

        ctx.beginPath();

        ctx.arc(r.x, r.y, 3, 0, Math.PI * 2);

        ctx.fill();

        // Explode at destination

        if (r.progress >= 1) {

            createExplosion(
                r.x,
                r.y,
                r.color
            );

            rockets.splice(i, 1);

        }

    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

}


// ==========================================
// 10. CREATE BEAUTIFUL FIREWORK BURSTS
// ==========================================

function addParticle(x, y, vx, vy, color, settings = {}) {

    if (particles.length > 1800) return;

    particles.push({

        x: x,
        y: y,

        vx: vx,
        vy: vy,

        color: color,

        alpha: 1,

        size: settings.size || 2,

        gravity: settings.gravity ?? 0.035,

        decay: settings.decay || 0.009,

        drag: settings.drag || 0.985,

        trail: settings.trail || false,

        history: []

    });

}


// ==========================================
// 11. FIREWORK EXPLOSION SHAPES
// ==========================================

function createExplosion(x, y, mainColor) {

    const types = [
        "peony",
        "ring",
        "willow",
        "heart"
    ];

    const type =
        types[Math.floor(Math.random() * types.length)];

    const count = type === "heart" ? 110 : 150;

    // Main colorful explosion

    for (let i = 0; i < count; i++) {

        const angle =
            Math.PI * 2 * i / count;

        let speed;
        let vx;
        let vy;

        if (type === "heart") {

            // Heart-shaped firework

            const t = angle;

            const hx =
                16 * Math.pow(Math.sin(t), 3);

            const hy =
                13 * Math.cos(t) -
                5 * Math.cos(2 * t) -
                2 * Math.cos(3 * t) -
                Math.cos(4 * t);

            vx = hx * 0.35;
            vy = -hy * 0.35;

        } else {

            if (type === "ring") {

                speed = 3.8;

            } else if (type === "willow") {

                speed = Math.random() * 3 + 2;

            } else {

                speed = Math.random() * 5 + 2.5;

            }

            vx = Math.cos(angle) * speed;
            vy = Math.sin(angle) * speed;

        }

        const color = Math.random() > 0.75
            ? "#ffffff"
            : mainColor;

        addParticle(
            x,
            y,
            vx,
            vy,
            color,
            {
                size: Math.random() * 2 + 1,
                gravity: type === "willow" ? 0.065 : 0.035,
                decay: type === "willow" ? 0.006 : 0.009,
                drag: type === "willow" ? 0.992 : 0.985,
                trail: true
            }
        );

    }

    // Inner white sparkling explosion

    for (let i = 0; i < 35; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 2.5 + 1;

        addParticle(
            x,
            y,
            Math.cos(angle) * speed,
            Math.sin(angle) * speed,
            "#ffffff",
            {
                size: Math.random() * 1.5 + 0.5,
                decay: 0.015
            }
        );

    }

    // Glitter particles

    for (let i = 0; i < 45; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 6;

        addParticle(
            x,
            y,
            Math.cos(angle) * speed,
            Math.sin(angle) * speed,
            Math.random() > 0.5 ? "#ffffff" : mainColor,
            {
                size: 1,
                gravity: 0.04,
                decay: 0.02
            }
        );

    }

}


// ==========================================
// 12. DRAW SPARKLING PARTICLES
// ==========================================

function drawParticles() {

    for (let i = particles.length - 1; i >= 0; i--) {

        const p = particles[i];

        if (p.trail) {

            p.history.push({
                x: p.x,
                y: p.y
            });

            if (p.history.length > 6) {
                p.history.shift();
            }

        }

        p.x += p.vx;
        p.y += p.vy;

        p.vx *= p.drag;
        p.vy *= p.drag;

        p.vy += p.gravity;

        p.alpha -= p.decay;

        ctx.save();

        ctx.globalAlpha = Math.max(0, p.alpha);

        // Draw particle trail

        if (p.history.length > 1) {

            ctx.beginPath();

            p.history.forEach((point, index) => {

                if (index === 0) {
                    ctx.moveTo(point.x, point.y);
                } else {
                    ctx.lineTo(point.x, point.y);
                }

            });

            ctx.strokeStyle = p.color;
            ctx.lineWidth = p.size * 0.7;

            ctx.shadowBlur = 8;
            ctx.shadowColor = p.color;

            ctx.stroke();

        }

        // Glowing particle

        ctx.fillStyle = p.color;

        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.restore();

        if (p.alpha <= 0) {
            particles.splice(i, 1);
        }

    }

}


// ==========================================
// 13. TOUCH AND CLICK
// ==========================================

canvas.addEventListener("pointerdown", function(event) {

    launchFirework(
        event.clientX,
        event.clientY
    );

});


// ==========================================
// 14. MAIN ANIMATION
// ==========================================

function animate(time) {

    ctx.clearRect(0, 0, width, height);

    drawGalaxies(time);

    drawStars();

    // Random shooting stars

    if (Math.random() < 0.002) {
        createShootingStar();
    }

    drawShootingStars();

    drawRockets();

    drawParticles();

    requestAnimationFrame(animate);

}


// ==========================================
// 15. START
// ==========================================

resizeCanvas();

requestAnimationFrame(animate);
