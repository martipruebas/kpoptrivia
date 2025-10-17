document.addEventListener('DOMContentLoaded', () => {
    const username = localStorage.getItem('currentUser');
    document.getElementById('user-name').textContent = username;

    const dashboardBtn = document.getElementById('dashboardBtn');
    dashboardBtn.addEventListener('click', () => {
        localStorage.removeItem('diplomaShown'); // permite mostrar diploma otra vez en el futuro
        window.location.href = 'dashboard.html';
    });

    // Confetti
    const confettiCanvas = document.getElementById('confetti-canvas');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
    const ctx = confettiCanvas.getContext('2d');
    let particles = [];

    for (let i = 0; i < 200; i++) {
        particles.push({
            x: Math.random() * confettiCanvas.width,
            y: Math.random() * confettiCanvas.height,
            r: Math.random() * 6 + 4,
            d: Math.random() * 10 + 5,
            color: `hsl(${Math.random()*360}, 70%, 60%)`,
            tilt: Math.random() * 10 - 10
        });
    }

    function draw() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        particles.forEach(p => {
            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.r, p.r/2);
            ctx.closePath();
            p.y += Math.random()*5 + 2;
            p.x += Math.sin(p.y * 0.05);
            if (p.y > confettiCanvas.height) p.y = -10;
        });
        requestAnimationFrame(draw);
    }

    draw();
});
