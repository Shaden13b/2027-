const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let width, height, dpr;

let stars = [];
let shootingStars = [];
let particles = [];

const colors = [
    "#ffffff",
    "#c8b6ff",
    "#a5b4fc",
    "#ffd6e7",
    "#d8f3ff",
    "#f5d78e"
];


// Canvas size

function resizeCanvas() {

    dpr = Math.min(window.devicePixelRatio || 1, 2);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    createStars();
}

window.addEventListener("resize", resizeCanvas);


// Create stars

function createStars() {

    stars = [];

    for (let i = 0; i < 220; i++) {

        stars.push({

            x: Math.random() * width,
            y: Math.random() * height,

            size: Math.random() * 1.8 + 0.7,

            opacity: Math.random() * 0.7 + 0.3,

            speed: Math.random() * 0.015 + 0.004,

            direction: Math.random() < 0.5 ? 1 : -1,

            fallSpeed: Math.random() * 0.5 + 0.15,

            drift: (Math.random() - 0.5) * 0.3,

            falling: Math.random() < 0.4

        });
    }
}


// Draw stars

function drawStars() {

    stars.forEach(star => {

        star.opacity += star.speed * star.direction;

        if (star.opacity >= 1 || star.opacity <= 0.2) {
            star.direction *= -1;
        }

        star.x += star.drift;

        if (star.falling) {
            star.y += star.fallSpeed;
        }

        if (star.y > height + 5) {
            star.y = -5;
            star.x = Math.random() * width;
        }

        if (star.x > width) star.x = 0;
        if (star.x < 0) star.x = width;

        ctx.globalAlpha = star.opacity;

        ctx.fillStyle = "#ffffff";

        ctx.shadowBlur = 12;
        ctx.shadowColor = "#aabaff";

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        if (star.size > 1.8) {

            ctx.fillRect(
                star.x - 4,
                star.y - 0.5,
                8,
                1
            );

            ctx.fillRect(
                star.x - 0.5,
                star.y - 4,
                1,
                8
            );
        }

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}


// Shooting stars

function createShootingStar() {

    shootingStars.push({

        x: Math.random() * width * 0.8,

        y: Math.random() * height * 0.5,

        length: Math.random() * 100 + 70,

        speed: Math.random() * 7 + 7,

        opacity: 1

    });
}


function drawShootingStars() {

    shootingStars.forEach((star, index) => {

        star.x += star.speed;

        star.y += star.speed * 0.45;

        star.opacity -= 0.012;

        ctx.beginPath();

        ctx.moveTo(star.x, star.y);

        ctx.lineTo(
            star.x - star.length,
            star.y - star.length * 0.45
        );

        ctx.strokeStyle =
            `rgba(220,230,255,${star.opacity})`;

        ctx.lineWidth = 2;

        ctx.shadowBlur = 15;
        ctx.shadowColor = "#ffffff";

        ctx.stroke();

        if (star.opacity <= 0) {
            shootingStars.splice(index, 1);
        }

    });

    ctx.shadowBlur = 0;
}


// Fireworks

function createExplosion(x, y, color) {

    const types = ["peony", "ring", "willow"];

    const type =
        types[Math.floor(Math.random() * types.length)];

    const count = 130;

    for (let i = 0; i < count; i++) {

        const angle = Math.PI * 2 * i / count;

        let speed;

        if (type === "ring") {
            speed = 4;
        }

        else if (type === "willow") {
            speed = Math.random() * 3 + 2;
        }

        else {
            speed = Math.random() * 5 + 2.5;
        }

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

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

    particles.forEach((p, index) => {

        p.x += p.vx;
        p.y += p.vy;

        p.vy += p.gravity;

        p.vx *= 0.99;
        p.vy *= 0.99;

        p.alpha -= p.decay;

        ctx.globalAlpha = Math.max(0, p.alpha);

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

        if (p.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
}


// Animation

function animate() {

    ctx.clearRect(0, 0, width, height);

    drawStars();

    drawShootingStars();

    drawParticles();

    if (Math.random() < 0.006 && shootingStars.length < 3) {
        createShootingStar();
    }

    requestAnimationFrame(animate);
}


// Click anywhere for fireworks

document.addEventListener("click", function(event) {

    const color =
        colors[Math.floor(Math.random() * colors.length)];

    createExplosion(
        event.clientX,
        event.clientY,
        color
    );

});


// YES button

const yesButton = document.getElementById("yesButton");

const noButton = document.getElementById("noButton");

const kissResponse = document.getElementById("kissResponse");

const wrongImage = document.getElementById("wrongImage");


yesButton.addEventListener("click", function(event) {

    event.stopPropagation();

    kissResponse.textContent =
        "GOOD BOY! I'm holding you to that promise. ❤️";

    kissResponse.style.color = "#e5dafa";

    wrongImage.classList.remove("show");

    createExplosion(
        width / 2,
        height / 2,
        "#ffb6d9"
    );

});


// NO button

noButton.addEventListener("click", function(event) {

    event.stopPropagation();

    kissResponse.textContent = "HOW DARE YOU?!!!?????!?!???";

    kissResponse.style.color = "#ffb6d9";

    wrongImage.classList.remove("show");

    void wrongImage.offsetWidth;

    wrongImage.classList.add("show");

});


// Start

resizeCanvas();

requestAnimationFrame(animate);