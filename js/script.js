// Utility: clamp
const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// Mobile navbar toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navLinks.classList.toggle('show');
  });
}

// Smooth scroll for in-page anchors
document.addEventListener('click', (e) => {
  const target = e.target.closest('a[href^="#"]');
  if (!target) return;
  const id = target.getAttribute('href');
  const el = document.querySelector(id);
  if (el) {
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
});

// Intersection Observer reveal
const revealElements = document.querySelectorAll('[data-reveal]');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealElements.forEach((el) => io.observe(el));

// Back to top
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) backToTop.classList.add('show');
    else backToTop.classList.remove('show');
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// 3D tilt for elements with data-tilt
const tiltNodes = document.querySelectorAll('[data-tilt]');
tiltNodes.forEach((node) => {
  const strength = 15; // deg
  const update = (e) => {
    const rect = node.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width; // 0..1
    const py = (e.clientY - rect.top) / rect.height; // 0..1
    const rx = clamp((0.5 - py) * strength * 2, -strength, strength);
    const ry = clamp((px - 0.5) * strength * 2, -strength, strength);
    node.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };
  const reset = () => {
    node.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
  };
  node.addEventListener('mousemove', update);
  node.addEventListener('mouseleave', reset);
});

// Magnetic buttons
const magnetics = document.querySelectorAll('.magnetic, .btn-primary, .btn-ghost');
magnetics.forEach((btn) => {
  const strength = 20;
  btn.addEventListener('mousemove', (e) => {
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width / 2;
    const y = e.clientY - r.top - r.height / 2;
    btn.style.transform = `translate(${x / strength}px, ${y / strength}px)`;
  });
  btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0,0)'; });
});

// Copy to clipboard for contact buttons
const copyButtons = document.querySelectorAll('[data-copy]');
copyButtons.forEach((el) => {
  el.addEventListener('click', async (e) => {
    const text = el.getAttribute('data-copy');
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      el.classList.add('copied');
      setTimeout(() => el.classList.remove('copied'), 1200);
    } catch (_) {}
  });
});

// Parallax background using canvas particles (lightweight)
const canvas = document.getElementById('bg-parallax');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;
  const particles = Array.from({ length: 60 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    z: Math.random() * 2 + 0.5,
    r: Math.random() * 2 + 0.5
  }));
  let mx = 0, my = 0;

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    particles.forEach(p => {
      const dx = (mx - w / 2) / 60 * p.z;
      const dy = (my - h / 2) / 60 * p.z;
      ctx.beginPath();
      const gx = p.x + dx;
      const gy = p.y + dy;
      const grad = ctx.createRadialGradient(gx, gy, 0, gx, gy, p.r * 16);
      grad.addColorStop(0, 'rgba(184,193,204,0.16)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.arc(gx, gy, p.r * 12, 0, Math.PI * 2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  };
  const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
  const move = (e) => { mx = e.clientX; my = e.clientY; };
  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', move);
  draw();
}

// Simple parallax on scroll for .parallax-bg
const pb = document.querySelector('.parallax-bg');
if (pb) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY * 0.2;
    pb.style.transform = `translateY(${y}px)`;
  });
}

