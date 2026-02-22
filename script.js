const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const STORAGE_KEY = 'portfolio-theme';

const applyTheme = (theme) => {
  if (theme !== 'light' && theme !== 'dark') return;

  body.classList.remove('theme-dark', 'theme-light');
  body.classList.add(`theme-${theme}`);
  themeIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
};

const savedTheme = localStorage.getItem(STORAGE_KEY) || 'dark';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
  const isDark = body.classList.contains('theme-dark');
  const nextTheme = isDark ? 'light' : 'dark';
  applyTheme(nextTheme);
  localStorage.setItem(STORAGE_KEY, nextTheme);
});

const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');
        obs.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
    rootMargin: '0px 0px -40px 0px',
  }
);

revealItems.forEach((item) => observer.observe(item));
