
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

            moveX: (Math.random() - 0.5) * 0.18,

            moveY: Math.random() * 0.15 + 0.02,

            falling: Math.random() < 0.35

        });

    }

}
