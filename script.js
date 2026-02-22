// Contact form submission handler
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.submit-btn');
  btn.textContent = 'Message Sent ✓';
  btn.style.background = 'var(--accent2)';
  btn.style.color = '#000';
  setTimeout(() => {
    btn.textContent = 'Send Message →';
    btn.style.background = '';
    btn.style.color = '';
    e.target.reset();
  }, 3000);
}

// Scroll animations using IntersectionObserver
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.style.animation = 'fadeUp 0.6s ease forwards';
      el.target.style.opacity = '0';
      observer.unobserve(el.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.product-card, .review-card, .feature').forEach(el => {
  el.style.opacity = '0';
  observer.observe(el);
});
