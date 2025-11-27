// Basic interactive behaviour for the portfolio site
(() => {
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.querySelector('.main-nav');
  const themeToggle = document.getElementById('theme-toggle');

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isVisible = nav.style.display === 'flex';
      nav.style.display = isVisible ? '' : 'flex';
    });
  }

  if (themeToggle) {
    const saved = localStorage.getItem('theme') || 'dark';
    if (saved === 'light') document.documentElement.classList.add('light-theme');
    updateThemeButton();
    themeToggle.addEventListener('click', () => {
      const isLight = document.documentElement.classList.toggle('light-theme');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      updateThemeButton();
    });
  }

  function updateThemeButton(){
    if (!themeToggle) return;
    const isLight = document.documentElement.classList.contains('light-theme');
    themeToggle.textContent = isLight ? '🌤' : '🌙';
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
    })
  });

  // Simple contact handler (no backend in this static sample)
  window.handleContact = function(e){
    e.preventDefault();
    const form = e.target;
    const fd = new FormData(form);
    const name = fd.get('name');
    const email = fd.get('email');
    // In a real site you'd POST to an endpoint here.
    alert(`Thanks ${name}! I'll reply to ${email} — this demo doesn't send messages.`);
    form.reset();
  };
})();
