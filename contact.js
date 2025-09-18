// Dark Mode Toggle
const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

// Sayfa açıldığında tema hatırlansın
window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
});

// CTA Butonları
document.querySelectorAll('.cta-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    if (!btn.classList.contains('phone-btn')) {
      e.preventDefault();
      alert('Form submitted! (This can be connected to backend later)');
    }
  });
});
