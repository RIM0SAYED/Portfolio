const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const overlay = document.getElementById("overlay");

menuToggle.addEventListener("click", () => 
{
    navLinks.classList.toggle("active");
    overlay.classList.toggle("active"); 
});

overlay.addEventListener("click", () => 
{
    navLinks.classList.remove("active");
    overlay.classList.remove("active");
});

/* =================Stars================= */

const canvas = document.querySelector('#about .stars-canvas');
const aboutSection = document.getElementById("about");

if (canvas) 
{
    const ctx = canvas.getContext('2d');
    let stars = [];
    let width, height;
    let animationId;
    let isVisible = true;

    const colors = ['#ffffff', '#6B46C1', '#D946EF', '#3B82F6'];

    function resize() 
    {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;

        stars = [];

        let numStars = Math.floor((width * height) / 2000);

        for (let i = 0; i < numStars; i++) 
        {
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                radius: Math.random() * 1 + 0.3,
                alpha: Math.random() * 0.8 + 0.2,
                delta: Math.random() * 0.02 + 0.005,
                color: colors[Math.floor(Math.random() * colors.length)],
                speed: Math.random() * 0.3 + 0.05
            });
        }
    }

    function draw() 
    {
        if (!isVisible) 
        {
            animationId = requestAnimationFrame(draw);
            return;
        }

        ctx.clearRect(0, 0, width, height);

        stars.forEach(s => 
        {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${hexToRgb(s.color)},${s.alpha})`;
            ctx.fill();

            s.y += s.speed;
            if (s.y > height) s.y = 0;

            s.alpha += s.delta;
            if (s.alpha <= 0 || s.alpha >= 1) s.delta = -s.delta;

        });

        animationId = requestAnimationFrame(draw);
    }

    function hexToRgb(hex) 
    {
        hex = hex.replace('#', '');
        let bigint = parseInt(hex, 16);
        let r = (bigint >> 16) & 255;
        let g = (bigint >> 8) & 255;
        let b = bigint & 255;
        return `${r},${g},${b}`;
    }

    const observer = new IntersectionObserver((entries) => 
    {
        entries.forEach(entry => 
        {
            isVisible = entry.isIntersecting;
        });
    });

    observer.observe(aboutSection);

    resize();
    draw();
    window.addEventListener('resize', resize);
}