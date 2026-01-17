document.addEventListener('DOMContentLoaded', () => {
  const stages = document.querySelectorAll('.timeline-stage');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.4 });

  stages.forEach(stage => observer.observe(stage));
});