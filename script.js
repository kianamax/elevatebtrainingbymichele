// Dark mode toggle
const toggleBtn = document.getElementById('theme-toggle');
const html = document.documentElement;

toggleBtn.addEventListener('click', () => {
  if (html.getAttribute('data-bs-theme') === 'dark') {
    html.setAttribute('data-bs-theme', 'light');
    toggleBtn.textContent = '🌙';
  } else {
    html.setAttribute('data-bs-theme', 'dark');
    toggleBtn.textContent = '☀️';
  }
});

// Optional: smooth scroll for anchor links (already has scroll-smooth class, but enhances)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});