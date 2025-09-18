// ==================== Dark Mode Toggle ====================
const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

// Sayfa açıldığında tema hatırlansın
window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
  animateText();
});

// ==================== Text Animation ====================
function animateText() {
  const texts = document.querySelectorAll('.animated-text');
  texts.forEach(text => {
    const content = text.textContent;
    text.textContent = '';
    let i = 0;
    const interval = setInterval(() => {
      if (i < content.length) {
        text.textContent += content[i];
        i++;
      } else {
        clearInterval(interval);
      }
    }, 30); // 30ms delay ile harf harf
  });
}

// ==================== WhatsApp Butonu ====================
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
createWhatsAppButton();
