/* ============================================
   智枢引擎 · Nexus Engine Code — 官网交互
   ============================================ */

// ====== 汉堡菜单 ======
(function hamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('navLinks');
  if (!btn || !links) return;
  btn.addEventListener('click', () => links.classList.toggle('open'));
  // 点击链接后关闭菜单
  links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => links.classList.remove('open'))
  );
})();

// ====== 导航栏滚动隐藏 ======
(function scrollNav() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  let lastScroll = 0;
  const threshold = 80;

  window.addEventListener('scroll', () => {
    const current = window.scrollY;
    if (current > threshold && current > lastScroll) {
      nav.classList.add('hidden');
    } else {
      nav.classList.remove('hidden');
    }
    lastScroll = current;
  });
})();

// ====== 安装命令复制 ======
function copyInstall() {
  const text = 'npm install -g nexus-engine';
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text);
  }
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2000);
  return false; /* prevent anchor default */
}

// ====== 滚动入场动画 (Intersection Observer) ======
(function revealOnScroll() {
  const els = document.querySelectorAll(
    '.feature-card, .product-card, .team-card, .contact-card, .timeline-item, .arch-layer'
  );
  if (els.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  els.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
})();

// ====== 数字滚动动画 ======
(function countUp() {
  const nums = document.querySelectorAll('.stat-num[data-target]');
  if (nums.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const raw = el.getAttribute('data-target');
        const target = parseInt(raw, 10);
        if (isNaN(target)) return;

        let current = 0;
        const duration = 1500;
        const start = performance.now();

        function tick(now) {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // ease-out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          current = Math.round(eased * target);
          el.textContent = current.toLocaleString() + '+';
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        observer.unobserve(el);
      });
    },
    { threshold: 0.3 }
  );

  nums.forEach(el => observer.observe(el));
})();

// ====== 平滑滚动 (polyfill for Safari) ======
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id === '#') return;
    const target = document.querySelector(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
