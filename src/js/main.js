/* ===== LOADER ===== */
const loaderFill = document.getElementById('loaderFill');
const loader = document.getElementById('loader');
let loadProgress = 0;
const loadInterval = setInterval(() => {
  loadProgress += Math.random() * 15;
  if(loadProgress >= 100) {
    loadProgress = 100;
    clearInterval(loadInterval);
    loaderFill.style.width = '100%';
    setTimeout(() => { loader.classList.add('hidden'); }, 400);
  }
  loaderFill.style.width = loadProgress + '%';
}, 80);

/* ===== PARTICLES ===== */
const canvas = document.getElementById('particles');
let ctx = null;
let particles = [];
function resizeCanvas() {
  if(!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
if (canvas) {
  // Respect reduced motion and small screens: reduce or disable particles
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const smallScreen = window.innerWidth < 700;
  if (reduce || smallScreen) {
    // lower opacity and fewer particles, or hide canvas
    canvas.style.opacity = '0.25';
  }
  ctx = canvas.getContext && canvas.getContext('2d');
  if (ctx && !reduce) {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    function createParticle() {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
        color: Math.random() > 0.5 ? '79,158,255' : '167,139,250'
      };
    }
    const count = smallScreen ? 20 : 80;
    for(let i = 0; i < count; i++) particles.push(createParticle());
    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if(p.x < 0) p.x = canvas.width;
        if(p.x > canvas.width) p.x = 0;
        if(p.y < 0) p.y = canvas.height;
        if(p.y > canvas.height) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.opacity})`;
        ctx.fill();
      });
      // Draw connections
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if(dist < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(79,158,255,${0.08 * (1 - dist / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });
      requestAnimationFrame(drawParticles);
    }
    drawParticles();
  } else if (canvas) {
    // Hide canvas if not used
    canvas.style.display = 'none';
  }
}

/* ===== TYPING EFFECT ===== */
const phrases = [
  'IT Developer & Engineer',
  'Network Architect',
  'Android Developer',
  'AI Enthusiast',
  'Problem Solver',
  'Full-Stack Builder'
];
let phraseIdx = 0, charIdx = 0, deleting = false;
const typingEl = document.getElementById('typingText');
function type() {
  const phrase = phrases[phraseIdx];
  if(deleting) {
    charIdx--;
    typingEl.textContent = phrase.substring(0, charIdx);
    if(charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; setTimeout(type, 400); return; }
    setTimeout(type, 60);
  } else {
    charIdx++;
    typingEl.textContent = phrase.substring(0, charIdx);
    if(charIdx === phrase.length) { deleting = true; setTimeout(type, 2000); return; }
    setTimeout(type, 90);
  }
}
setTimeout(type, 1500);

/* ===== THEME TOGGLE ===== */
const themeBtn = document.getElementById('themeToggle');
function applyTheme(isDarkMode) {
  document.documentElement.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  if (themeBtn) {
    themeBtn.innerHTML = isDarkMode ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
    themeBtn.setAttribute('aria-pressed', String(isDarkMode));
  }
}

// Determine initial theme: localStorage -> html[data-theme] -> prefers-color-scheme -> default dark
let isDark = true;
const saved = localStorage.getItem('theme');
if (saved === 'light' || saved === 'dark') {
  isDark = saved === 'dark';
} else if (document.documentElement.hasAttribute('data-theme')) {
  isDark = document.documentElement.getAttribute('data-theme') === 'dark';
} else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
  isDark = false;
}
applyTheme(isDark);

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    isDark = !isDark;
    applyTheme(isDark);
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

/* ===== HAMBURGER ===== */
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');
const mobileClose = document.getElementById('mobileClose');
function openMobileNav(){
  if(!mobileNav||!hamburger) return;
  mobileNav.classList.add('open');
  mobileNav.setAttribute('aria-hidden','false');
  hamburger.setAttribute('aria-expanded','true');
  // focus first link
  const first = mobileNav.querySelector('a');
  if(first) first.focus();
}
function closeMobileNav(){
  if(!mobileNav||!hamburger) return;
  mobileNav.classList.remove('open');
  mobileNav.setAttribute('aria-hidden','true');
  hamburger.setAttribute('aria-expanded','false');
  hamburger.focus();
}
if (hamburger) {
  hamburger.addEventListener('click', () => openMobileNav());
}
if (mobileClose) {
  mobileClose.addEventListener('click', () => closeMobileNav());
}
// Close on Escape when mobile nav open
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && mobileNav && mobileNav.classList.contains('open')) closeMobileNav();
});
// Close when a mobile nav link is clicked
if (mobileNav) {
  mobileNav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => closeMobileNav());
  });
  mobileNav.setAttribute('aria-hidden','true');
}

/* ===== SCROLL REVEALS ===== */
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

/* ===== SKILL BARS ===== */
const skillFills = document.querySelectorAll('.skill-fill');
const skillObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting) {
      e.target.style.width = e.target.dataset.width;
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.3 });
skillFills.forEach(el => skillObs.observe(el));

/* ===== COUNTERS ===== */
const counters = document.querySelectorAll('.counter');
const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if(e.isIntersecting) {
      const target = +e.target.dataset.target;
      let current = 0;
      const step = Math.ceil(target / 30);
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        e.target.textContent = current;
        if(current >= target) clearInterval(timer);
      }, 60);
      counterObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObs.observe(c));

/* ===== BACK TO TOP ===== */
const btt = document.getElementById('btt');
window.addEventListener('scroll', () => {
  btt.classList.toggle('visible', window.scrollY > 400);
});

/* ===== FORM SUBMIT ===== */
function handleFormSubmit(btn) {
  btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
  btn.style.background = 'linear-gradient(135deg,#34d399,#059669)';
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    btn.style.background = '';
  }, 3000);
}

/* ===== DOWNLOAD CV ===== */
function downloadCV(e) {
  e.preventDefault();
  const link = document.createElement('a');
  // Use a relative path to the project's assets folder
  link.href = '../assets/Abdii_Husein_CV.pdf';
  link.download = 'Abdii_Husein_CV.pdf';
  link.click();
}

// Wire up download and form buttons (removed inline onclicks)
const dl = document.getElementById('downloadCV');
if(dl){
  dl.addEventListener('click', (e)=>downloadCV(e));
}
const formBtn = document.getElementById('formSubmit');
if(formBtn){
  formBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    handleFormSubmit(formBtn);
  });
}

/* ===== SMOOTH NAV ACTIVE ===== */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if(window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
  });
});
