// ─────────────────────────────────────────────
// EMAILJS CONFIGURATION
// ─────────────────────────────────────────────
const EMAILJS_PUBLIC_KEY  = 'dQWrgV7_h0U0R9yyO';
const EMAILJS_SERVICE_ID  = 'service_iq4tq9b';
const EMAILJS_TEMPLATE_ID = 'template_1aqh3vg';

emailjs.init(EMAILJS_PUBLIC_KEY);

// ─────────────────────────────────────────────
// TOAST HELPER
// ─────────────────────────────────────────────
function showToast(type, message) {
  const toast = document.getElementById('toast');
  toast.className = 'show ' + type;
  toast.querySelector('.toast-icon').textContent = type === 'success' ? '◈' : '✕';
  toast.querySelector('.toast-msg').textContent  = message;
  setTimeout(() => { toast.className = ''; }, 4500);
}

// ─────────────────────────────────────────────
// SEND EMAIL
// ─────────────────────────────────────────────
function sendEmail() {
  const name    = document.getElementById('senderName').value.trim();
  const email   = document.getElementById('senderEmail').value.trim();
  const subject = document.getElementById('subject').value.trim();
  const message = document.getElementById('message').value.trim();
  const btn     = document.getElementById('submitBtn');

  if (!name || !email || !subject || !message) {
    showToast('error', 'All fields required — fill the form');
    return;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    showToast('error', 'Invalid email address detected');
    return;
  }

  btn.disabled = true;
  btn.classList.add('loading');
  btn.querySelector('.btn-text').textContent = 'Transmitting...';

  const templateParams = {
    from_name:  name,
    from_email: email,
    subject:    subject,
    message:    message,
    to_email:   'amohdanas125@gmail.com'
  };

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
    .then(() => {
      showToast('success', 'Message transmitted successfully ◈');
      document.getElementById('senderName').value  = '';
      document.getElementById('senderEmail').value = '';
      document.getElementById('subject').value     = '';
      document.getElementById('message').value     = '';
    })
    .catch((err) => {
      console.error('EmailJS error:', err);
      showToast('error', 'Transmission failed — try again');
    })
    .finally(() => {
      btn.disabled = false;
      btn.classList.remove('loading');
      btn.querySelector('.btn-text').textContent = '◈ Transmit Message';
    });
}

// ─────────────────────────────────────────────
// CURSOR
// ─────────────────────────────────────────────
const dot  = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
function animCursor() {
  dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  rx += (mx - rx) * 0.12; ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

// ─────────────────────────────────────────────
// PARTICLES  — blue & white theme
// ─────────────────────────────────────────────
const canvas = document.getElementById('particle-canvas');
const ctx    = canvas.getContext('2d');
let W, H, particles;

function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
resize();
window.addEventListener('resize', () => { resize(); initParticles(); });

function initParticles() {
  const count = Math.floor((W * H) / 12000);
  particles = Array.from({ length: count }, () => ({
    x:     Math.random() * W,
    y:     Math.random() * H,
    vx:    (Math.random() - 0.5) * 0.4,
    vy:    (Math.random() - 0.5) * 0.4,
    r:     Math.random() * 1.5 + 0.5,
    alpha: Math.random() * 0.5 + 0.15,
    // each particle is either blue or dark (no gold)
    isBlue: Math.random() > 0.4
  }));
}
initParticles();

function drawParticles() {
  ctx.clearRect(0, 0, W, H);

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
    if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;

    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    // blue dots or soft dark dots — no gold
    ctx.fillStyle = p.isBlue
      ? `rgba(21,102,204,${p.alpha})`
      : `rgba(10,12,18,${p.alpha * 0.4})`;
    ctx.fill();

    // connecting lines
    for (let j = i + 1; j < particles.length; j++) {
      const q = particles[j];
      const dx = p.x - q.x, dy = p.y - q.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 130) {
        const t = 1 - dist / 130;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(q.x, q.y);
        // lines: blue or very light gray — no gold
        ctx.strokeStyle = (p.isBlue || q.isBlue)
          ? `rgba(21,102,204,${t * 0.18})`
          : `rgba(10,12,18,${t * 0.07})`;
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();

// ─────────────────────────────────────────────
// INTERSECTION OBSERVER
// ─────────────────────────────────────────────
const sections = document.querySelectorAll('section');
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
sections.forEach(s => obs.observe(s));
document.getElementById('hero').classList.add('visible');