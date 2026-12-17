/**
 * Portafolio - Moises Junior Riega Cuchula
 * Funcionalidades: tema claro/oscuro, menú móvil, scroll suave activo,
 * formulario de contacto (demo) y botón volver arriba.
 */

document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;
  const header = document.querySelector('.header');
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTop = document.getElementById('backToTop');
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');
  const yearEl = document.getElementById('currentYear');

  // ==========================
  // AÑO ACTUAL (FOOTER)
  // ==========================
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ==========================
  // TEMA CLARO / OSCURO
  // ==========================
  const THEME_KEY = 'portfolio-theme';

  function getPreferredTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
    // Si no hay preferencia guardada, respetar preferencia del sistema
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    body.classList.toggle('dark', isDark);

    // Actualizar accesibilidad y etiqueta del botón
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute('aria-label', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
    themeToggle.setAttribute('title', isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');

    // Actualizar color de la barra del navegador en móviles (si existe)
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0f141b' : '#f7f8fb');
    }
  }

  function toggleTheme() {
    const isDark = body.classList.contains('dark');
    const newTheme = isDark ? 'light' : 'dark';
    applyTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
  }

  // Aplicar tema inicial
  applyTheme(getPreferredTheme());

  // Evento de click en el botón de tema
  themeToggle.addEventListener('click', toggleTheme);

  // ==========================
  // MENÚ MÓVIL
  // ==========================
  function openMenu() {
    navMenu.classList.add('open');
    menuToggle.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Cerrar menú');
  }

  function closeMenu() {
    navMenu.classList.remove('open');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú');
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.contains('open');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Cerrar menú al hacer clic en un enlace
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  // Cerrar menú al hacer clic fuera
  document.addEventListener('click', (event) => {
    const isOpen = navMenu.classList.contains('open');
    if (!isOpen) return;

    const clickedInsideMenu = navMenu.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      closeMenu();
    }
  });

  // Cerrar menú con Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMenu();
      menuToggle.focus();
    }
  });

  // Cerrar menú si se vuelve a escritorio
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860) {
      closeMenu();
    }
  });

  // ==========================
  // HEADER AL HACER SCROLL
  // ==========================
  function handleHeaderScroll() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  // ==========================
  // ENLACE ACTIVO SEGÚN SECCIÓN
  // ==========================
  const sections = document.querySelectorAll('section[id]');

  function updateActiveLink() {
    const scrollPosition = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${sectionId}"]`);

      if (!link) return;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // ==========================
  // BOTÓN VOLVER ARRIBA
  // ==========================
  function handleBackToTop() {
    if (window.scrollY > 500) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }
  }

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  window.addEventListener('scroll', handleBackToTop, { passive: true });
  handleBackToTop();

  // ==========================
  // FORMULARIO DE CONTACTO (DEMO)
  // ==========================
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showFeedback(message, type) {
    formFeedback.textContent = message;
    formFeedback.className = 'form-feedback ' + (type || '');
  }

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      showFeedback('Por favor, completa todos los campos antes de enviar.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showFeedback('Por favor, ingresa un correo electrónico válido.', 'error');
      return;
    }

    // Simulación de envío (sin backend)
    showFeedback('¡Gracias por tu mensaje, ' + name.split(' ')[0] + '! Te responderé pronto.', 'success');
    contactForm.reset();

    // Limpiar mensaje después de unos segundos
    setTimeout(() => {
      showFeedback('', '');
    }, 6000);
  });
});
