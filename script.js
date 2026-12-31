
// ==========================================
// 1. CANVAS SETTINGS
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
// 2. RESIZE CANVAS FOR IPHONE
// ==========================================

function resizeCanvas() {

    dpr = Math.min(window.devicePixelRatio || 1, 2);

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
// 3. CREATE TWINKLING STARS
// ==========================================

function createStars() {

    stars = [];

    for (let i = 0; i < 350; i++) {

        stars.push({

            x: Math.random() * width,
            y: Math.random() * height,

            size: Math.random() * 1.5 + 0.3,

            opacity: Math.random(),

            speed: Math.random() * 0.012 + 0.003,

            direction: Math.random() > 0.5 ? 1 : -1

        });

    }

}


// ==========================================
// 4. DRAW ANIMATED STARS
// ==========================================

function drawStars() {

    stars.forEach(star => {

        star.opacity += star.speed * star.direction;

        if (star.opacity >= 1 || star.opacity <= 0.15) {

            star.direction *= -1;

        }

        ctx.save();

        ctx.globalAlpha = star.opacity;

        ctx.fillStyle = "#dce7ff";

        ctx.shadowBlur = star.size * 8;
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

        // Some stars have glowing cross-shaped rays

        if (star.size > 1.3) {

            ctx.strokeStyle = "#dce7ff";
            ctx.lineWidth = 0.5;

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
// 5. CREATE SPIRAL GALAXIES
// ==========================================

function createGalaxies() {

    galaxies = [];

    const positions = [

        {
            x: width * 0.13,
            y: height * 0.22,
            size: Math.min(width * 0.19, 100),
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

        for (let i = 0; i < 600; i++) {

            const arm = i % 3;

            const angle =
                (i / 600) * Math.PI * 5 +
                arm * (Math.PI * 2 / 3);

            const distance = Math.random() * 0.9;

            const spread = Math.random() * 0.18;

            points.push({

                x: Math.cos(angle) * distance +
                   (Math.random() - 0.5) * spread,

                y: Math.sin(angle) * distance * 0.55 +
                   (Math.random() - 0.5) * spread,

                size: Math.random() * 1.3 + 0.3,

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
// 6. DRAW MOVING GALAXIES
// ==========================================

function drawGalaxies(time) {

    galaxies.forEach(galaxy => {

        ctx.save();

        // Slow galaxy rotation

        const rotation =
            galaxy.rotation + time * 0.000025;

        ctx.translate(galaxy.x, galaxy.y);
        ctx.rotate(rotation);

        // Nebula glow

        const glow = ctx.createRadialGradient(
            0, 0, 0,
            0, 0, galaxy.size
        );

        glow.addColorStop(
            0,
            "rgba(220,215,255,0.35)"
        );

        glow.addColorStop(
            0.3,
            "rgba(110,130,255,0.18)"
        );

        glow.addColorStop(
            0.7,
            "rgba(90,70,180,0.08)"
        );

        glow.addColorStop(
            1,
            "rgba(30,30,90,0)"
        );

        ctx.fillStyle = glow;

        ctx.beginPath();

        ctx.arc(
            0, 0,
            galaxy.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        // Spiral galaxy stars

        galaxy.points.forEach(point => {

            ctx.globalAlpha = point.opacity;

            ctx.fillStyle = "#cbd5ff";

            ctx.shadowBlur = 8;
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
// 7. CREATE FIREWORK ROCKET
// ==========================================

function launchFirework(x, y) {

    const startX =
        width * 0.15 + Math.random() * width * 0.7;

    const startY = height + 10;

    rockets.push({

        x: startX,
        y: startY,

        targetX: x,
        targetY: y,

        vx: (x - startX) / 35,
        vy: (y - startY) / 35,

        color: colors[
            Math.floor(Math.random() * colors.length)
        ],

        trail: []

    });

}


// ==========================================
// 8. DRAW ROCKETS
// ==========================================

function drawRockets() {

    for (let i = rockets.length - 1; i >= 0; i--) {

        const rocket = rockets[i];

        rocket.trail.push({
            x: rocket.x,
            y: rocket.y
        });

        if (rocket.trail.length > 10) {
            rocket.trail.shift();
        }

        rocket.x += rocket.vx;
        rocket.y += rocket.vy;

        // Rocket trail

        ctx.beginPath();

        rocket.trail.forEach((point, index) => {

            if (index === 0) {
                ctx.moveTo(point.x, point.y);
            } else {
                ctx.lineTo(point.x, point.y);
            }

        });

        ctx.strokeStyle = rocket.color;
        ctx.lineWidth = 2;

        ctx.shadowBlur = 12;
        ctx.shadowColor = rocket.color;

        ctx.stroke();

        // Rocket head

        ctx.beginPath();

        ctx.arc(
            rocket.x,
            rocket.y,
            3,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#ffffff";
        ctx.fill();

        // Explosion at destination

        const dx = rocket.x - rocket.targetX;
        const dy = rocket.y - rocket.targetY;

        if (Math.sqrt(dx * dx + dy * dy) < 13) {

            createExplosion(
                rocket.x,
                rocket.y,
                rocket.color
            );

            rockets.splice(i, 1);

        }

    }

    ctx.shadowBlur = 0;

}


// ==========================================
// 9. CREATE FIREWORK EXPLOSIONS
// ==========================================

function createExplosion(x, y, color) {

    const types = [
        "burst",
        "ring",
        "willow",
        "heart"
    ];

    const type =
        types[Math.floor(Math.random() * types.length)];

    const count = type === "heart" ? 90 : 130;

    for (let i = 0; i < count; i++) {

        let angle;
        let speed;
        let vx;
        let vy;

        if (type === "heart") {

            const t = (i / count) * Math.PI * 2;

            const hx =
                16 * Math.pow(Math.sin(t), 3);

            const hy =
                13 * Math.cos(t) -
                5 * Math.cos(2 * t) -
                2 * Math.cos(3 * t) -
                Math.cos(4 * t);

            vx = hx * 0.24;
            vy = -hy * 0.24;

        } else {

            angle = Math.PI * 2 * i / count;

            if (type === "ring") {

                speed = 3.5;

            } else if (type === "willow") {

                speed = Math.random() * 4 + 1;

            } else {

                speed = Math.random() * 5 + 2;

            }

            vx = Math.cos(angle) * speed;
            vy = Math.sin(angle) * speed;

        }

        particles.push({

            x: x,
            y: y,

            vx: vx,
            vy: vy,

            alpha: 1,

            gravity: type === "willow" ? 0.045 : 0.025,

            decay: type === "willow" ? 0.006 : 0.012,

            color: color,

            size: Math.random() * 2 + 1,

            trail: []

        });

    }

}


// ==========================================
// 10. DRAW PARTICLES
// ==========================================

function drawParticles() {

    for (let i = particles.length - 1; i >= 0; i--) {

        const p = particles[i];

        p.trail.push({
            x: p.x,
            y: p.y
        });

        if (p.trail.length > 5) {
            p.trail.shift();
        }

        p.x += p.vx;
        p.y += p.vy;

        p.vy += p.gravity;

        // Air resistance

        p.vx *= 0.99;
        p.vy *= 0.99;

        p.alpha -= p.decay;

        // Draw particle trail

        ctx.save();

        ctx.globalAlpha = Math.max(0, p.alpha * 0.4);

        ctx.beginPath();

        p.trail.forEach((point, index) => {

            if (index === 0) {
                ctx.moveTo(point.x, point.y);
            } else {
                ctx.lineTo(point.x, point.y);
            }

        });

        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size;

        ctx.stroke();

        // Draw glowing particle

        ctx.globalAlpha = Math.max(0, p.alpha);

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            p.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = p.color;

        ctx.shadowBlur = 15;
        ctx.shadowColor = p.color;

        ctx.fill();

        ctx.restore();

        if (p.alpha <= 0) {

            particles.splice(i, 1);

        }

    }

}


// ==========================================
// 11. ANIMATION LOOP
// ==========================================

function animate(time) {

    ctx.clearRect(0, 0, width, height);

    // Background

    drawGalaxies(time);
    drawStars();

    // Fireworks

    drawRockets();
    drawParticles();

    requestAnimationFrame(animate);

}


// ==========================================
// 12. TOUCH AND MOUSE INTERACTION
// ==========================================

canvas.addEventListener("pointerdown", function(event) {

    launchFirework(
        event.clientX,
        event.clientY
    );

});


// ==========================================
// 13. START WEBSITE
// ==========================================

resizeCanvas();

requestAnimationFrame(animate);
