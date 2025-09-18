// Dark Mode Toggle
const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

// Sayfa açıldığında tema hatırlansın ve WhatsApp butonu ekle
window.addEventListener('DOMContentLoaded', () => {
    if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
    createWhatsAppButton();
    loadGalleryImages();
});

// WhatsApp Butonu (JS ile)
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

// Gallery JS - Otomatik fotoğraf ekleme
function loadGalleryImages() {
    const gallery = document.getElementById('gallery');
    for (let i = 1; i <= 24; i++) {
        const img = document.createElement('img');
        img.src = `assets/gallery/${i}.jpg`;
        img.alt = `Cleaning Photo ${i}`;
        gallery.appendChild(img);
    }
}