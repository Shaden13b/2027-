const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let width;
let height;

let stars = [];
let shootingStars = [];
let particles = [];
let rockets = [];

// Adjust canvas size
function resizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * window.devicePixelRatio;
    canvas.height = height * window.devicePixelRatio;

    ctx.setTransform(
        window.devicePixelRatio, 0,
        0, window.devicePixelRatio,
        0, 0
    );

    width = window.innerWidth;
    height = window.innerHeight;

    createStars();
}

window.addEventListener("resize", resizeCanvas);


// Create moving stars
function createStars() {
    stars = [];

    for (let i = 0; i < 300; i++) {
        stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 1.8 + 0.3,
            opacity: Math.random(),
            speed: Math.random() * 0.015 + 0.003,
            direction: Math.random() > 0.5 ? 1 : -1,
            moveX: (Math.random() - 0.5) * 0.15,
            moveY: Math.random() * 0.25 + 0.05,
            falling: Math.random() < 0.35
        });
    }
}


// Draw and animate stars
function drawStars() {
    stars.forEach(star => {

        star.opacity += star.speed * star.direction;

        if (star.opacity >= 1 || star.opacity <= 0.2) {
            star.direction *= -1;
        }

        star.x += star.moveX;

        if (star.falling) {
            star.y += star.moveY;
        }

        if (star.y > height) {
            star.y = -5;
            star.x = Math.random() * width;
        }

        if (star.x > width) star.x = 0;
        if (star.x < 0) star.x = width;

        ctx.globalAlpha = star.opacity;
        ctx.fillStyle = "#ffffff";
        ctx.shadowBlur = 8;
        ctx.shadowColor = "#aabaff";

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();

        // Add a sparkle shape to some stars
        if (star.size > 1.5) {
            ctx.fillRect(
                star.x - 3,
                star.y - 0.4,
                6,
                0.8
            );

            ctx.fillRect(
                star.x - 0.4,
                star.y - 3,
                0.8,
                6
            );
        }
    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}


// Shooting stars
function createShootingStar() {
    shootingStars.push({
        x: Math.random() * width,
        y: Math.random() * height * 0.5,
        length: Math.random() * 100 + 60,
        speed: Math.random() * 8 + 6,
        opacity: 1
    });
}

function drawShootingStars() {
    shootingStars.forEach((star, index) => {

        star.x += star.speed;
        star.y += star.speed * 0.5;
        star.opacity -= 0.012;

        ctx.beginPath();
        ctx.moveTo(star.x, star.y);

        ctx.lineTo(
            star.x - star.length,
            star.y - star.length * 0.5
        );

        ctx.strokeStyle =
            `rgba(220, 230, 255, ${star.opacity})`;

        ctx.lineWidth = 2;
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#aabaff";
        ctx.stroke();

        if (star.opacity <= 0) {
            shootingStars.splice(index, 1);
        }
    });

    ctx.shadowBlur = 0;
}


// Create fireworks
function createExplosion(x, y, color) {

    const types = ["peony", "ring", "willow"];
    const type = types[Math.floor(Math.random() * types.length)];

    const count = 150;

    for (let i = 0; i < count; i++) {

        const angle = Math.PI * 2 * i / count;

        let speed;

        if (type === "ring") {
            speed = 3.8;
        } else if (type === "willow") {
            speed = Math.random() * 3 + 2;
        } else {
            speed = Math.random() * 5 + 2.5;
        }

        const vx = Math.cos(angle) * speed;
        const vy = Math.sin(angle) * speed;

        particles.push({
            x: x,
            y: y,
            vx: vx,
            vy: vy,
            color: color,
            alpha: 1,
            decay: Math.random() * 0.012 + 0.006,
            size: Math.random() * 2 + 1,
            gravity: type === "willow" ? 0.035 : 0.015
        });
    }
}


// Draw fireworks
function drawParticles() {

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += particle.gravity;

        particle.vx *= 0.99;
        particle.vy *= 0.99;

        particle.alpha -= particle.decay;

        ctx.globalAlpha = particle.alpha;
        ctx.fillStyle = particle.color;

        ctx.shadowBlur = 12;
        ctx.shadowColor = particle.color;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }
    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}


// Firework colors
const colors = [
    "#ffffff",
    "#c8b6ff",
    "#a5b4fc",
    "#ffd6e7",
    "#d8f3ff",
    "#f5d78e"
];


// Animation loop
function animate() {

    ctx.clearRect(0, 0, width, height);

    drawStars();
    drawShootingStars();
    drawParticles();

    // Random shooting stars
    if (Math.random() < 0.006 && shootingStars.length < 3) {
        createShootingStar();
    }

    requestAnimationFrame(animate);
}


// Tap anywhere to create fireworks
canvas.addEventListener("pointerdown", function(event) {

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    createExplosion(
        event.clientX,
        event.clientY,
        color
    );
});


// YES and NO buttons
const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const kissResponse = document.getElementById("kissResponse");

yesButton.addEventListener("click", function(event) {

    event.stopPropagation();

    kissResponse.textContent =
        "GOOD BOY! I'm holding you to that promise. ❤️";

    kissResponse.style.color = "#e5dafa";

    createExplosion(
        width / 2,
        height / 2,
        "#ffb6d9"
    );
});


noButton.addEventListener("click", function(event) {

    event.stopPropagation();

    kissResponse.textContent =
        "EXCUSE ME?! 😭 You might wanna rethink that answer...";

    kissResponse.style.color = "#ffb6d9";
});


// Start website
resizeCanvas();
requestAnimationFrame(animate);