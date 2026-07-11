document.addEventListener('DOMContentLoaded', () => {
  const loader = document.querySelector('.page-loader');
  const navLinks = document.querySelectorAll('.nav-links a');
  const navToggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.nav-links');
  const themeToggle = document.querySelector('.theme-toggle');
  const scrollTopBtn = document.querySelector('.scroll-top');
  const revealItems = document.querySelectorAll('.reveal');
  const faqItems = document.querySelectorAll('.faq-item');
  const contactForm = document.querySelector('#contact-form');
  const formStatus = document.querySelector('#form-status');

  const setActiveLink = () => {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === path || (path === '' && href === 'index.html'));
    });
  };

  const initTheme = () => {
    const savedTheme = localStorage.getItem('elc-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    document.body.setAttribute('data-theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      themeToggle.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    }
  };

  const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    document.body.setAttribute('data-theme', nextTheme);
    localStorage.setItem('elc-theme', nextTheme);
    themeToggle.setAttribute('aria-label', nextTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
    themeToggle.innerHTML = nextTheme === 'dark' ? '☀️' : '🌙';
  };

  const handleScroll = () => {
    const shouldShow = window.scrollY > 700;
    scrollTopBtn?.classList.toggle('is-visible', shouldShow);
    revealItems.forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight - 120) {
        item.classList.add('is-visible');
      }
    });
  };

  navToggle?.addEventListener('click', () => {
    mobileNav?.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', mobileNav?.classList.contains('is-open'));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav?.classList.remove('is-open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  themeToggle?.addEventListener('click', toggleTheme);
  scrollTopBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  faqItems.forEach((item) => {
    const button = item.querySelector('.faq-question');
    button?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach((entry) => entry.classList.remove('active'));
      if (!isActive) item.classList.add('active');
    });
  });

  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = formData.get('name')?.toString().trim() || '';
    const email = formData.get('email')?.toString().trim() || '';
    const topic = formData.get('topic')?.toString().trim() || 'General inquiry';
    const message = formData.get('message')?.toString().trim() || '';

    if (!name || !email || !message) {
      formStatus.className = 'form-status is-error is-visible';
      formStatus.textContent = 'Please complete your name, email, and message before sending.';
      return;
    }

    const subject = encodeURIComponent(`ELC contact request: ${topic}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`);
    const mailtoLink = `mailto:europeslast.chance@web.de?subject=${subject}&body=${body}`;

    window.location.href = mailtoLink;
    formStatus.className = 'form-status is-success is-visible';
    formStatus.textContent = 'Your default email app should open with a prepared message. Please send it from there.';
    contactForm.reset();
  });

  window.addEventListener('scroll', handleScroll, { passive: true });
  setActiveLink();
  initTheme();
  handleScroll();

  setTimeout(() => {
    loader?.classList.add('is-hidden');
    setTimeout(() => loader?.remove(), 500);
  }, 700);
});
