// Dark Mode Toggle
const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

// Sayfa açıldığında tema hatırlansın
window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
  attachFavoriteEvents();
  attachCTAEvents();
  createWhatsAppButton();
});

// Favori Butonları
function attachFavoriteEvents() {
  document.querySelectorAll('.favorite-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      btn.classList.toggle('favorited');
      btn.textContent = btn.classList.contains('favorited') ? '❤️' : '🤍';
    });
  });
}

// CTA Butonları (Book Now → Contact Us)
function attachCTAEvents() {
  document.querySelectorAll('.cta-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.href = 'contact.html';
    });
  });
}

// WhatsApp Butonu (JS ile ekleme)
function createWhatsAppButton() {
  if (!document.querySelector('.whatsapp-btn')) {
    const whatsappBtn = document.createElement('a');
    whatsappBtn.href = 'https://wa.me/19497952150';
    whatsappBtn.target = '_blank';
    whatsappBtn.className = 'whatsapp-btn';
    
    const img = document.createElement('img');
    img.src = 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg';
    img.alt = 'WhatsApp';
    
    whatsappBtn.appendChild(img);
    document.body.appendChild(whatsappBtn);
  }
}
