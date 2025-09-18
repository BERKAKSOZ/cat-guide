// Dark Mode Toggle
const themeToggle = document.querySelector('.theme-toggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  localStorage.setItem('theme', document.body.classList.contains('dark-mode') ? 'dark' : 'light');
});

// Sayfa açıldığında tema hatırlansın
window.addEventListener('DOMContentLoaded', () => {
  if (localStorage.getItem('theme') === 'dark') document.body.classList.add('dark-mode');
  typeText();
});

// Kelime kelime metin animasyonu
const textContent = `Getting your space professionally cleaned by American Power Cleaning is easy and straightforward. Here’s how our process works:

1. Contact Us
Reach out to us via phone at 949-795-2150 or email us at Americanpowercleaninginc@gmail.com to discuss your cleaning needs and schedule an appointment.

2. Get a Quote
We will provide you with a free, no-obligation quote based on your specific cleaning requirements. Our transparent pricing ensures there are no hidden fees.

3. Schedule Your Cleaning
Choose a convenient time for your cleaning service. We offer flexible scheduling options, including weekly, bi-weekly, or monthly appointments to fit your busy lifestyle.

4. Professional Cleaning Service
Our experienced team will arrive on time and fully equipped to perform the cleaning service. We follow a detailed checklist to ensure every corner of your space is spotless.

5. Inspection and Feedback
After the cleaning, we encourage you to inspect the work and provide feedback. Your satisfaction is our priority, and we strive to meet and exceed your expectations.

6. Enjoy Your Clean Space
Relax and enjoy your beautifully cleaned home or office. With American Power Cleaning, you can trust that your space is in expert hands.`;

function typeText() {
  const container = document.getElementById('animated-text');
  const words = textContent.split(' ');
  let i = 0;
  container.textContent = '';

  function addWord() {
    if (i < words.length) {
      container.textContent += words[i] + ' ';
      i++;
      setTimeout(addWord, 50); // Kelime kelime 50ms aralık
    }
  }

  addWord();
}

// Book Now butonu Contact Us sayfasına yönlendirir
document.getElementById('book-now-btn').addEventListener('click', () => {
  window.location.href = 'contact.html';
});

// Call us butonu tıklanınca telefon araması başlatır
document.getElementById('call-us-btn').addEventListener('click', () => {
  window.location.href = 'tel:+19497952150';
});
