// Toggle menu
document.querySelector('.menu-toggle').addEventListener('click', () => {
    document.querySelector('.nav-links').classList.toggle('show');
  });
  
  // Smooth scroll
  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
  });
  
  // Download resume
  document.getElementById('download-resume').addEventListener('click', () => {
    alert('Resume download triggered!');
  });
  
  // Dark mode toggle
  document.querySelector('.dark-mode-toggle').addEventListener('click', () => {
    document.body.classList.toggle('dark');
  });
  
  // Contact form
  document.getElementById('contact-form').addEventListener('submit', e => {
    e.preventDefault();
    document.getElementById('form-message').textContent = "Thanks for reaching out!";
    e.target.reset();
  });