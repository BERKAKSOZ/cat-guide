// Dark Mode Toggle
const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

// Tema hatırlansın
window.addEventListener('DOMContentLoaded', () => {
  if(localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
  typeWriterEffect();
});

// Know More butonu → How It Works sayfasına yönlendir
document.getElementById('knowMoreBtn').addEventListener('click', () => {
  window.location.href = 'howitworks.html';
});

// Call butonu
document.getElementById('callBtn').addEventListener('click', () => {
  window.location.href = 'tel:9497952150';
});

// ==================== Typewriter Effect ====================
function typeWriterEffect() {
  const elements = [
    {id: 'title', delay: 30},
    {id: 'subtitle', delay: 20},
    {id: 'description', delay: 1}
  ];

  elements.forEach(el => {
    const element = document.getElementById(el.id);
    const text = element.textContent;
    element.textContent = '';
    let i = 0;
    const timer = setInterval(() => {
      element.textContent += text.charAt(i);
      i++;
      if (i === text.length) clearInterval(timer);
    }, el.delay);
  });
}
