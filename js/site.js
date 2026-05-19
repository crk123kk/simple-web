document.documentElement.classList.add('has-js');

const header = document.querySelector('.site-header');
const progress = document.querySelector('.progress');
const heroBg = document.querySelector('.hero-bg');
const cursorLight = document.querySelector('.cursor-light');
const mobileToggle = document.querySelector('.mobile-toggle');
const backTop = document.getElementById('backTop');

function updateScrollState() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
  if (progress) progress.style.width = `${pct}%`;
  if (header) header.classList.toggle('scrolled', window.scrollY > 18);
  if (heroBg) heroBg.style.transform = `translateY(${window.scrollY * 0.08}px) scale(1.03)`;
}

window.addEventListener('scroll', updateScrollState, { passive: true });
updateScrollState();

window.addEventListener('mousemove', (event) => {
  if (cursorLight) {
    cursorLight.style.left = `${event.clientX}px`;
    cursorLight.style.top = `${event.clientY}px`;
  }
  if (heroBg && window.scrollY < window.innerHeight) {
    const x = (event.clientX / window.innerWidth - 0.5) * 10;
    const y = (event.clientY / window.innerHeight - 0.5) * 8;
    heroBg.style.backgroundPosition = `calc(50% + ${x}px) calc(50% + ${y}px)`;
  }
});

if (mobileToggle) {
  mobileToggle.addEventListener('click', () => {
    document.body.classList.toggle('menu-open');
  });
}

document.querySelectorAll('.mobile-menu a').forEach((link) => {
  link.addEventListener('click', () => document.body.classList.remove('menu-open'));
});

document.querySelectorAll('.nav-item').forEach((item) => {
  const trigger = item.querySelector('.nav-trigger');
  if (!trigger) return;

  item.addEventListener('mouseenter', () => item.classList.add('mega-open'));
  item.addEventListener('mouseleave', () => item.classList.remove('mega-open'));
  trigger.addEventListener('click', (event) => {
    if (!item.querySelector('.mega')) return;
    event.preventDefault();
    document.querySelectorAll('.nav-item.mega-open').forEach((openItem) => {
      if (openItem !== item) openItem.classList.remove('mega-open');
    });
    item.classList.toggle('mega-open');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    document.querySelectorAll('.nav-item.mega-open').forEach((item) => item.classList.remove('mega-open'));
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.14 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

function animateCounts(scope) {
  scope.querySelectorAll('[data-count]').forEach((node) => {
    if (node.dataset.done) return;
    node.dataset.done = 'true';
    const target = Number(node.dataset.count);
    const suffix = node.dataset.suffix || '';
    const duration = 1050;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

document.querySelectorAll('.tab-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const id = button.dataset.tab;
    const shell = button.closest('.tabs');
    if (!shell) return;
    shell.querySelectorAll('.tab-btn').forEach((btn) => btn.classList.toggle('active', btn === button));
    shell.querySelectorAll('.tab-panel').forEach((panel) => panel.classList.toggle('active', panel.dataset.panel === id));
  });
});

document.querySelectorAll('.faq-item').forEach((item) => {
  const question = item.querySelector('.faq-q');
  const answer = item.querySelector('.faq-a');
  const sync = () => {
    if (!answer) return;
    answer.style.maxHeight = item.classList.contains('active') ? `${answer.scrollHeight}px` : '0px';
  };
  if (question) {
    question.addEventListener('click', () => {
      item.classList.toggle('active');
      sync();
    });
  }
  sync();
});

document.querySelectorAll('.resource-card').forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    card.style.setProperty('--my', `${event.clientY - rect.top}px`);
  });
});

document.querySelectorAll('.tilt').forEach((card) => {
  card.addEventListener('mousemove', (event) => {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = (x / rect.width - 0.5) * 6;
    const rotateX = (y / rect.height - 0.5) * -6;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-7px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

document.querySelectorAll('.magnetic').forEach((button) => {
  button.addEventListener('mousemove', (event) => {
    const rect = button.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2) * 0.14;
    const y = (event.clientY - rect.top - rect.height / 2) * 0.2;
    button.style.transform = `translate(${x}px, ${y}px)`;
  });
  button.addEventListener('mouseleave', () => {
    button.style.transform = '';
  });
});

if (backTop) {
  backTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

document.querySelectorAll('.contact-form').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('需求已记录在当前表单中。正式上线时可接入企业微信、邮箱通知、CRM 或 WordPress 表单插件。');
  });
});
