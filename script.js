
// =====================================
// 1. CANVAS SETTINGS
// =====================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let width;
let height;

let stars = [];
let galaxies = [];
let particles = [];

const colors = [
    "#ffffff",
    "#a8c7ff",
    "#b69cff",
    "#ffb6d9",
    "#ffd98e",
    "#83eaff",
    "#d9a7ff"
];


// =====================================
// 2. RESIZE CANVAS
// =====================================

function resizeCanvas() {

    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

    createStars();
    createGalaxies();

}

window.addEventListener("resize", resizeCanvas);


// =====================================
// 3. CREATE BACKGROUND STARS
// =====================================

function createStars() {

    stars = [];

    for (let i = 0; i < 300; i++) {

        stars.push({

            x: Math.random() * width,
            y: Math.random() * height,

            size: Math.random() * 1.8 + 0.3,

            opacity: Math.random(),

            speed: Math.random() * 0.02 + 0.005

        });

    }

}


// =====================================
// 4. DRAW STARS
// =====================================

function drawStars() {

    stars.forEach(star => {

        star.opacity += star.speed;

        if (star.opacity > 1 || star.opacity < 0.2) {
            star.speed *= -1;
        }

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `rgba(220,230,255,${star.opacity})`;

        ctx.fill();

    });

}


// =====================================
// 5. CREATE SPIRAL GALAXIES
// =====================================

function createGalaxies() {

    galaxies = [];

    // Galaxy positions

    const positions = [

        {
            x: width * 0.15,
            y: height * 0.22,
            size: 85,
            rotation: -0.5
        },

        {
            x: width * 0.85,
            y: height * 0.78,
            size: 100,
            rotation: 0.8
        },

        {
            x: width * 0.85,
            y: height * 0.15,
            size: 55,
            rotation: 0.3
        }

    ];

    positions.forEach(galaxy => {

        let points = [];

        // Create spiral arms

        for (let i = 0; i < 450; i++) {

            const arm = i % 3;

            const angle =
                (i / 450) * Math.PI * 5 +
                arm * (Math.PI * 2 / 3);

            const distance =
                0.15 + Math.random() * 0.85;

            const spread = Math.random() * 0.25;

            const x =
                Math.cos(angle) * distance +
                (Math.random() - 0.5) * spread;

            const y =
                Math.sin(angle) * distance * 0.55 +
                (Math.random() - 0.5) * spread;

            points.push({

                x: x,
                y: y,

                size: Math.random() * 1.5 + 0.3,

                opacity: Math.random() * 0.7 + 0.2

            });

        }

        galaxies.push({

            ...galaxy,
            points: points

        });

    });

}


// =====================================
// 6. DRAW SPIRAL GALAXIES
// =====================================

function drawGalaxies() {

    galaxies.forEach(galaxy => {

        ctx.save();

        ctx.translate(galaxy.x, galaxy.y);
        ctx.rotate(galaxy.rotation);

        // Galaxy glowing center

        const glow = ctx.createRadialGradient(
            0, 0, 0,
            0, 0, galaxy.size
        );

        glow.addColorStop(0, "rgba(210,200,255,0.4)");
        glow.addColorStop(0.3, "rgba(120,130,255,0.16)");
        glow.addColorStop(1, "rgba(50,60,150,0)");

        ctx.fillStyle = glow;

        ctx.beginPath();

        ctx.arc(
            0, 0,
            galaxy.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        // Draw spiral stars

        galaxy.points.forEach(point => {

            ctx.beginPath();

            ctx.arc(
                point.x * galaxy.size,
                point.y * galaxy.size,
                point.size,
                0,
                Math.PI * 2
            );

            ctx.fillStyle =
                `rgba(210,215,255,${point.opacity})`;

            ctx.shadowBlur = 7;
            ctx.shadowColor = "#9baaff";

            ctx.fill();

        });

        ctx.restore();

    });

    ctx.shadowBlur = 0;

}


// =====================================
// 7. CREATE FIREWORKS
// =====================================

function createFirework(x, y) {

    const color =
        colors[Math.floor(Math.random() * colors.length)];

    // Choose random firework shape

    const types = ["burst", "ring", "heart"];

    const type =
        types[Math.floor(Math.random() * types.length)];

    const count = type === "heart" ? 90 : 100;

    for (let i = 0; i < count; i++) {

        let angle;
        let speed;

        if (type === "heart") {

            // Heart shape formula

            const t = (i / count) * Math.PI * 2;

            const heartX =
                16 * Math.pow(Math.sin(t), 3);

            const heartY =
                13 * Math.cos(t) -
                5 * Math.cos(2 * t) -
                2 * Math.cos(3 * t) -
                Math.cos(4 * t);

            particles.push({

                x: x,
                y: y,

                vx: heartX * 0.22,
                vy: -heartY * 0.22,

                alpha: 1,
                color: color,
                size: 2

            });

        } else {

            // Circular or ring fireworks

            angle = Math.PI * 2 * i / count;

            speed = type === "ring"
                ? 3
                : Math.random() * 5 + 1.5;

            particles.push({

                x: x,
                y: y,

                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,

                alpha: 1,
                color: color,

                size: Math.random() * 2 + 1

            });

        }

    }

}


// =====================================
// 8. ANIMATE FIREWORKS
// =====================================

function animate() {

    ctx.clearRect(0, 0, width, height);

    // Draw background

    drawGalaxies();
    drawStars();

    // Update fireworks

    for (let i = particles.length - 1; i >= 0; i--) {

        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;

        p.vy += 0.025;

        p.alpha -= 0.012;

        // Draw particle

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

        if (p.alpha <= 0) {

            particles.splice(i, 1);

        }

    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    requestAnimationFrame(animate);

}


// =====================================
// 9. CLICK TO CELEBRATE
// =====================================

document.addEventListener("pointerdown", function(event) {

    createFirework(
        event.clientX,
        event.clientY
    );

});


// =====================================
// 10. START WEBSITE
// =====================================

resizeCanvas();
animate();
