/* ============================================
   NAJMLABS — Scripts
   ============================================ */

// --- Flying Stars Background ---
(function initStars() {
  const canvas = document.getElementById('stars-canvas');
  const ctx = canvas.getContext('2d');
  let stars = [];
  let shootingStars = [];
  const STAR_COUNT = 200;
  const SHOOTING_INTERVAL = 3000;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createStar() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speed: Math.random() * 0.3 + 0.05,
      opacity: Math.random() * 0.7 + 0.3,
      twinkleSpeed: Math.random() * 0.02 + 0.005,
      twinklePhase: Math.random() * Math.PI * 2,
    };
  }

  function createShootingStar() {
    const angle = (Math.random() * 30 + 15) * (Math.PI / 180);
    const speed = Math.random() * 8 + 6;
    return {
      x: Math.random() * canvas.width * 0.7,
      y: Math.random() * canvas.height * 0.3,
      length: Math.random() * 80 + 40,
      speed,
      angle,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      opacity: 1,
      life: 1,
      decay: Math.random() * 0.01 + 0.008,
    };
  }

  function init() {
    resize();
    stars = [];
    for (let i = 0; i < STAR_COUNT; i++) {
      stars.push(createStar());
    }
  }

  function drawStar(star, time) {
    const twinkle = Math.sin(time * star.twinkleSpeed + star.twinklePhase) * 0.3 + 0.7;
    const alpha = star.opacity * twinkle;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(200, 190, 255, ${alpha})`;
    ctx.fill();

    if (star.size > 1.5) {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(166, 153, 239, ${alpha * 0.15})`;
      ctx.fill();
    }
  }

  function drawShootingStar(ss) {
    const tailX = ss.x - Math.cos(ss.angle) * ss.length;
    const tailY = ss.y - Math.sin(ss.angle) * ss.length;

    const gradient = ctx.createLinearGradient(tailX, tailY, ss.x, ss.y);
    gradient.addColorStop(0, `rgba(166, 153, 239, 0)`);
    gradient.addColorStop(0.7, `rgba(200, 190, 255, ${ss.opacity * 0.5})`);
    gradient.addColorStop(1, `rgba(255, 255, 255, ${ss.opacity})`);

    ctx.beginPath();
    ctx.moveTo(tailX, tailY);
    ctx.lineTo(ss.x, ss.y);
    ctx.strokeStyle = gradient;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(ss.x, ss.y, 3, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 255, 255, ${ss.opacity})`;
    ctx.fill();
  }

  let lastShootingTime = 0;
  let time = 0;

  function animate(timestamp) {
    time = timestamp * 0.001;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const star of stars) {
      star.y -= star.speed;
      star.x += star.speed * 0.2;
      if (star.y < -10) {
        star.y = canvas.height + 10;
        star.x = Math.random() * canvas.width;
      }
      if (star.x > canvas.width + 10) {
        star.x = -10;
      }
      drawStar(star, time);
    }

    if (timestamp - lastShootingTime > SHOOTING_INTERVAL) {
      shootingStars.push(createShootingStar());
      lastShootingTime = timestamp;
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const ss = shootingStars[i];
      ss.x += ss.vx;
      ss.y += ss.vy;
      ss.life -= ss.decay;
      ss.opacity = Math.max(0, ss.life);

      drawShootingStar(ss);

      if (ss.life <= 0 || ss.x > canvas.width + 100 || ss.y > canvas.height + 100) {
        shootingStars.splice(i, 1);
      }
    }

    requestAnimationFrame(animate);
  }

  window.addEventListener('resize', () => {
    resize();
  });

  init();
  requestAnimationFrame(animate);
})();

// --- Scroll Animations ---
(function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.animate-on-scroll').forEach((el) => {
    observer.observe(el);
  });

  document.querySelectorAll('.process-step').forEach((el) => {
    observer.observe(el);
  });
})();

// --- Header scroll effect ---
(function initHeaderScroll() {
  const header = document.getElementById('header');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        header.classList.toggle('scrolled', window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  });
})();

// --- Smooth Nav Scroll ---
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// --- Service Tabs ---
(function initServiceTabs() {
  const tabs = document.querySelectorAll('.service-tab');
  const cards = document.querySelectorAll('.service-card');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const tabName = tab.dataset.tab;

      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      cards.forEach((card) => {
        card.classList.remove('active');
        if (card.dataset.card === tabName) {
          card.classList.add('active');
        }
      });
    });
  });
})();

// --- Portfolio Slider ---
(function initPortfolioSlider() {
  const tabs = document.querySelectorAll('.portfolio-tab');
  const slides = document.querySelectorAll('.portfolio-slide');
  const prevBtn = document.querySelector('.portfolio-prev');
  const nextBtn = document.querySelector('.portfolio-next');
  let currentSlide = 0;
  const total = slides.length;

  function showSlide(index) {
    currentSlide = ((index % total) + total) % total;
    slides.forEach((s) => s.classList.remove('active'));
    tabs.forEach((t) => t.classList.remove('active'));
    slides[currentSlide].classList.add('active');
    tabs[currentSlide].classList.add('active');
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      showSlide(parseInt(tab.dataset.ptab));
    });
  });

  prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
  nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
})();

// --- Contact Form ---
document.getElementById('contactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-submit');
  const originalText = btn.textContent;
  btn.textContent = 'Отправлено!';
  btn.style.background = 'linear-gradient(103deg, rgba(40, 202, 66, 0.7) 4.5%, rgba(40, 150, 66, 0.3) 97%)';

  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
    e.target.reset();
  }, 2000);
});

// --- Parallax for tech stack icons on mouse move ---
(function initStackParallax() {
  const stackSection = document.querySelector('.stack-cloud');
  if (!stackSection) return;

  stackSection.addEventListener('mousemove', (e) => {
    const rect = stackSection.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    stackSection.querySelectorAll('.stack-icon').forEach((icon, i) => {
      const depth = (i % 3 + 1) * 8;
      const moveX = x * depth;
      const moveY = y * depth;
      icon.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  });

  stackSection.addEventListener('mouseleave', () => {
    stackSection.querySelectorAll('.stack-icon').forEach((icon) => {
      icon.style.transform = '';
    });
  });
})();
