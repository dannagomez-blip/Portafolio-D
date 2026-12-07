/* ==========================================================
   FRAGMENTO — SCRIPT PRINCIPAL (script.js)
   ========================================================== */

// Forzar que la página siempre cargue desde el principio
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
if (window.location.hash) {
  history.replaceState(null, '', window.location.pathname + window.location.search);
}
window.scrollTo(0, 0);

window.addEventListener('pageshow', (e) => {
  if (e.persisted) { window.scrollTo(0, 0); }
});

window.addEventListener('beforeunload', () => { window.scrollTo(0, 0); });

// 1. Pantalla de carga (Loader unificado)
window.addEventListener('load', () => {
  document.documentElement.style.scrollBehavior = 'auto';
  window.scrollTo(0, 0);

  const loader = document.getElementById('loader');
  const svg = document.querySelector('.logo-svg');

  if (loader && svg) {
    setTimeout(() => {
      svg.classList.add('explode');
      setTimeout(() => {
        loader.classList.add('hidden');
        document.documentElement.style.scrollBehavior = '';
      }, 1500);
    }, 500);
  } else {
    document.documentElement.style.scrollBehavior = '';
  }
});

document.addEventListener('DOMContentLoaded', () => {
  // Asegurar que el fondo global y la posición inicien limpios
  window.scrollTo(0, 0);
  const bg = document.getElementById('bg-space');
  if (bg) bg.setAttribute('data-theme', 'inicio');

  // 2. Control del menú lateral y accesibilidad
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.querySelectorAll('.geo-item, .footer-links a');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        if (menuToggle) {
          menuToggle.checked = false;
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  if (menuToggle) {
    menuToggle.addEventListener('change', () => {
      menuToggle.setAttribute('aria-expanded', menuToggle.checked);
    });
  }

  // Cierre con tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuToggle && menuToggle.checked) {
      menuToggle.checked = false;
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // 3. Intersection Observer para animaciones reveal al hacer scroll
  const revealElements = document.querySelectorAll('.reveal');
  const observerOptions = {
    threshold: 0.15
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  // 4. Formulario de contacto unificado y validación
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        formFeedback.className = 'form-feedback error';
        formFeedback.textContent = 'Por favor, completa todos los campos requeridos.';
        return;
      }

      formFeedback.className = 'form-feedback success';
      formFeedback.textContent = '¡Mensaje enviado con éxito! Te responderemos muy pronto.';
      contactForm.reset();

      setTimeout(() => {
        formFeedback.textContent = '';
        formFeedback.className = '';
      }, 5000);
    });
  }

  // 5. FONDO GLOBAL FIJO: Parallax por capas y Cambio de color por sección
  const bgSpace = document.getElementById("bg-space");
  const landingSections = document.querySelectorAll(".landing-page");

  if (bgSpace && landingSections.length) {
    const sectionObserverOptions = {
      root: null,
      threshold: 0.4
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const theme = entry.target.getAttribute("data-section-theme");
          if (theme) {
            bgSpace.setAttribute("data-theme", theme);
          }
        }
      });
    }, sectionObserverOptions);

    landingSections.forEach(sec => sectionObserver.observe(sec));

    let currentScroll = window.pageYOffset;
    let ticking = false;

    const parallaxLayers = bgSpace.querySelectorAll("[data-speed]");

    window.addEventListener("scroll", () => {
      currentScroll = window.pageYOffset;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          parallaxLayers.forEach((layer) => {
            const speed = parseFloat(layer.getAttribute("data-speed")) || 0.1;
            const yOffset = currentScroll * speed;
            layer.style.transform = `translate3d(0, ${yOffset}px, 0)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // 6. Conexión de tarjetas del Simulador (captura la imagen y la envía al modal)
  const simCards = document.querySelectorAll('.sim-card[data-key]');
  simCards.forEach(card => {
    card.addEventListener('click', () => {
      const key = card.getAttribute('data-key');
      const imgEl = card.querySelector('img');
      const imgSrc = imgEl ? imgEl.getAttribute('src') : '';
      
      if (typeof abrirSimModal === 'function') {
        abrirSimModal(key, imgSrc);
      }
    });
  });

  // Botón "Cuenta tu historia" del simulador
  const btnCuentaHistoria = document.getElementById('btn-abrir-cuenta-tu-historia');
  if (btnCuentaHistoria) {
    btnCuentaHistoria.addEventListener('click', () => {
      if (typeof abrirModalCuentaHistoria === 'function') {
        abrirModalCuentaHistoria();
      }
    });
  }
});

/* ==========================================================
   MERCHANDISING: ventana de detalle y galería
   ========================================================== */
const MERCH_CONTACT = {
  instagram: "https://instagram.com/tu_usuario"
};

const MERCH = [
  {
    tag: "// PRENDA",
    title: "HOODIE FRAGMENTO",
    desc: "Buzo oversized con estampado reflectivo de la marca.",
    price: "$ 105.000",
    extras: ["IMG/Modelo hoddie2.webp", "IMG/Camiseta y hoddie.webp"]
  },
  {
    tag: "// PRENDA",
    title: "CAMISETA CONCEPTUAL",
    desc: "Camiseta 100% algodón con diseño tangram exclusivo.",
    price: "$ 85.000",
    extras: ["IMG/Camiseta atrás.webp", "IMG/Camiseta y hoddie 2.webp"]
  },
  {
    tag: "// ACCESORIO",
    title: "LIBRETA DE APUNTES",
    desc: "Cuaderno de tapa dura para plasmar tus propias ideas.",
    price: "$ 45.000",
    extras: ["IMG/Libreta 2.webp"]
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("merchModal");
  if (!modal) return;

  const mainImg = document.getElementById("merchMain");
  const dotsBox = document.getElementById("merchDots");
  const counter = document.getElementById("merchCounter");
  const controls = document.getElementById("merchControls");
  const prevBtn = document.getElementById("merchPrev");
  const nextBtn = document.getElementById("merchNext");

  let candidates = [];
  let loaded = [];
  let images = [];
  let current = 0;
  let currentTitle = "";

  function render() {
    if (!images.length) return;
    current = (current + images.length) % images.length;
    mainImg.src = images[current];
    mainImg.alt = currentTitle;

    dotsBox.innerHTML = "";
    images.forEach((_, i) => {
      const d = document.createElement("span");
      d.className = "merch-dot" + (i === current ? " active" : "");
      d.addEventListener("click", () => { current = i; render(); });
      dotsBox.appendChild(d);
    });

    const pad = (n) => String(n).padStart(2, "0");
    counter.textContent = `${pad(current + 1)} / ${pad(images.length)}`;

    const many = images.length > 1;
    if (prevBtn) prevBtn.style.display = many ? "" : "none";
    if (nextBtn) nextBtn.style.display = many ? "" : "none";
    if (controls) controls.style.display = many ? "" : "none";
  }

  function refreshImages() {
    images = candidates.filter((_, i) => loaded[i]);
    render();
  }

  function openMerch(index) {
    const item = MERCH[index];
    if (!item) return;

    document.getElementById("merchTag").textContent = item.tag;
    document.getElementById("merchTitle").textContent = item.title;
    document.getElementById("merchDesc").textContent = item.desc;
    document.getElementById("merchPrice").textContent = item.price;

    document.getElementById("merchInstagram").href = MERCH_CONTACT.instagram;

    const cardImg = document.querySelector(`.merch-item[data-merch="${index}"] img`);
    const cover = cardImg ? cardImg.getAttribute("src") : "";
    candidates = [cover, ...item.extras].filter(Boolean);
    loaded = candidates.map((_, i) => i === 0);
    currentTitle = item.title;
    current = 0;
    refreshImages();

    candidates.forEach((src, i) => {
      if (i === 0) return;
      const probe = new Image();
      probe.onload = () => { loaded[i] = true; refreshImages(); };
      probe.src = src;
    });

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeMerch() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
  }

  if (prevBtn) prevBtn.addEventListener("click", () => { current--; render(); });
  if (nextBtn) nextBtn.addEventListener("click", () => { current++; render(); });

  document.querySelectorAll(".merch-item").forEach((card) => {
    card.addEventListener("click", () => openMerch(parseInt(card.dataset.merch, 10)));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openMerch(parseInt(card.dataset.merch, 10));
      }
    });
  });

  const closeBtn = document.getElementById("merchClose");
  if (closeBtn) closeBtn.addEventListener("click", closeMerch);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeMerch(); });

  // Modal informativo de ayuda con IA en el footer
  const aiModal = document.getElementById("aiCreditModal");
  const openAiBtn = document.getElementById("openAiCreditModal");
  const closeAiBtn = document.getElementById("closeAiCreditModal");

  if (aiModal && openAiBtn) {
    function openAiModal() {
      aiModal.classList.add("active");
      aiModal.setAttribute("aria-hidden", "false");
    }

    function closeAiModal() {
      aiModal.classList.remove("active");
      aiModal.setAttribute("aria-hidden", "true");
    }

    openAiBtn.addEventListener("click", openAiModal);
    if (closeAiBtn) closeAiBtn.addEventListener("click", closeAiModal);
    aiModal.addEventListener("click", (e) => {
      if (e.target === aiModal) closeAiModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && aiModal.classList.contains("active")) {
        closeAiModal();
      }
    });
  }
});