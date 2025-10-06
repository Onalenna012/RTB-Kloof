// Scroll Animation Observer
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Only observe once
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all elements with fade-in class
document.addEventListener('DOMContentLoaded', () => {
  const fadeElements = document.querySelectorAll('.fade-in');
  fadeElements.forEach(element => observer.observe(element));
});

// Disable parallax on mobile devices
function handleParallax() {
  const parallaxElements = document.querySelectorAll('.parallax');
  if (window.innerWidth <= 768) {
    parallaxElements.forEach(el => el.style.backgroundAttachment = 'scroll');
  } else {
    parallaxElements.forEach(el => el.style.backgroundAttachment = 'fixed');
  }
}

// Initial check and listen for window resize
window.addEventListener('load', handleParallax);
window.addEventListener('resize', handleParallax);

// Enable smooth scrolling for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});
