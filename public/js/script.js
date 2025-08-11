document.addEventListener("DOMContentLoaded", () => {
  const sections = ["banner", "categoria","cursado", "historia", "contacto"];
  sections.forEach(section => {
    const container = document.getElementById(section);
    if (container) {
      fetch(`/partials/${section}`)
        .then(res => res.ok ? res.text() : Promise.reject())
        .then(html => container.innerHTML = html)
        .catch(() => container.innerHTML = `<p>Error al cargar la sección: ${section}</p>`);
    }
  });

  AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
  });

  const menuToggle = document.getElementById('menu-toggle');
  const menuList = document.getElementById('menu-list');

  if (menuToggle && menuList) {
    menuToggle.addEventListener('click', () => {
      menuList.classList.toggle('show');
    });

    // Scroll suave personalizado y cierre de menú
    menuList.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        menuList.classList.remove('show');

        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY;
          smoothScrollTo(targetPosition, 1000); // 1000ms = 1 segundo
        }
      });
    });
  }

  // Función para scroll lento personalizado
  function smoothScrollTo(targetY, duration) {
    const startY = window.scrollY;
    const distance = targetY - startY;
    let startTime = null;

    function animation(currentTime) {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);

      window.scrollTo(0, startY + distance * easeInOutQuad(progress));

      if (progress < 1) {
        requestAnimationFrame(animation);
      }
    }

    function easeInOutQuad(t) {
      return t < 0.5
        ? 2 * t * t
        : -1 + (4 - 2 * t) * t;
    }

    requestAnimationFrame(animation);
  }
});
