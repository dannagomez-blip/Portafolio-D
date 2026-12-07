/* ==========================================================
   FRAGMENTO — MURO DE EXPERIENCIAS (muro.js)
   ========================================================== */

(function () {
  'use strict';

  // Mensajes semilla etiquetados como material del equipo FRAGMENTO
  const MENSAJES_SEMILLA = [
    {
      id: 'semilla-1',
      tipo: 'Pensé en dejarlo',
      texto: 'Mensaje del equipo FRAGMENTO: En los momentos de mayor duda académica, recuerda hacer una pausa antes de tomar decisiones definitivas.',
      tangram: 'triangulo',
      acompanados: 42,
      fecha: new Date(Date.now() - 86400000 * 5).toISOString(),
      origen: 'equipo'
    },
    {
      id: 'semilla-2',
      tipo: 'Volví a empezar',
      texto: 'Mensaje del equipo FRAGMENTO: Cambiar de rumbo o de carrera no es fracasar; es ajustar las coordenadas hacia donde realmente reside tu vocación.',
      tangram: 'cuadrado',
      acompanados: 35,
      fecha: new Date(Date.now() - 86400000 * 4).toISOString(),
      origen: 'equipo'
    },
    {
      id: 'semilla-3',
      tipo: 'Lo que me motivó',
      texto: 'Mensaje del equipo FRAGMENTO: Apóyate en tus pasiones artísticas y en tus compañeros de equipo cuando sientas que la carga es demasiado pesada.',
      tangram: 'rombo',
      acompanados: 58,
      fecha: new Date(Date.now() - 86400000 * 3).toISOString(),
      origen: 'equipo'
    },
    {
      id: 'semilla-4',
      tipo: 'Para quien lo necesita',
      texto: 'Mensaje del equipo FRAGMENTO: No estás solo ni sola en este camino. Hay redes institucionales y líneas de apoyo dispuestas a escucharte siempre.',
      tangram: 'triangulo',
      acompanados: 64,
      fecha: new Date(Date.now() - 86400000 * 2).toISOString(),
      origen: 'equipo'
    },
    {
      id: 'semilla-5',
      tipo: 'Pensé en dejarlo',
      texto: 'Mensaje del equipo FRAGMENTO: La presión familiar y social puede ser abrumadora, pero tu salud mental y tu bienestar están siempre primero.',
      tangram: 'cuadrado',
      acompanados: 29,
      fecha: new Date(Date.now() - 86400000 * 1).toISOString(),
      origen: 'equipo'
    },
    {
      id: 'semilla-6',
      tipo: 'Volví a empezar',
      texto: 'Mensaje del equipo FRAGMENTO: Cada semestre trae nuevos aprendizajes. Ten paciencia contigo mismo mientras construyes tu futuro profesional.',
      tangram: 'rombo',
      acompanados: 51,
      fecha: new Date(Date.now()).toISOString(),
      origen: 'equipo'
    }
  ];

  let filtroActual = 'todos';
  let ordenActual = 'recientes';
  let paginaActual = 1;
  const porPagina = 12;

  const GROSERIAS = ['puta', 'mierda', 'imbecil', 'estupido', 'idiota', 'cabron', 'pendejo', 'huevon'];
  const PALABRAS_RIESGO = ['suicidio', 'matar', 'morir', 'acabar con mi vida', 'colgarme', 'cortarme', 'no quiero vivir', 'quiero morir'];

  document.addEventListener('DOMContentLoaded', () => {
    limpiarBasuraYRestaurarSemillas();
    inicializarMuroObserver();
    inicializarControlesFormulario();
    inicializarFiltrosYOrden();
    cargarYRenderizarMuro();
  });

  // Función que elimina publicaciones con secuencias de spam o letras aleatorias
  function limpiarBasuraYRestaurarSemillas() {
    try {
      let locales = JSON.parse(localStorage.getItem('fragmento_muro_mensajes'));
      if (locales && Array.isArray(locales)) {
        locales = locales.filter(m => {
          if (m.origen === 'equipo') return true;
          // Eliminar si tiene secuencias de teclado sin sentido (ej. mas de 15 letras seguidas)
          const tienePalabraInfinita = /\b\w{16,}\b/.test(m.texto);
          const tieneSpamLetras = /(.)\1{4,}/.test(m.texto);
          return !tienePalabraInfinita && !tieneSpamLetras;
        });
        localStorage.setItem('fragmento_muro_mensajes', JSON.stringify(locales));
      } else {
        localStorage.setItem('fragmento_muro_mensajes', JSON.stringify(MENSAJES_SEMILLA));
      }
    } catch (e) {
      localStorage.setItem('fragmento_muro_mensajes', JSON.stringify(MENSAJES_SEMILLA));
    }
  }

  function inicializarMuroObserver() {
    try {
      const elementosReveal = document.querySelectorAll('#muro .reveal');
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, obs) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              obs.unobserve(entry.target);
            }
          });
        }, { threshold: 0.01 });

        elementosReveal.forEach(el => observer.observe(el));
      }

      setTimeout(() => {
        elementosReveal.forEach(el => el.classList.add('visible'));
      }, 1500);
    } catch (e) {}
  }

  function inicializarControlesFormulario() {
    try {
      const textarea = document.getElementById('muro-input-texto');
      const charCounter = document.getElementById('muro-current-chars');
      if (textarea && charCounter) {
        textarea.addEventListener('input', () => {
          charCounter.textContent = textarea.value.length;
        });
      }

      const chipsTipo = document.querySelectorAll('.muro-chip-tipo');
      chipsTipo.forEach(chip => {
        chip.addEventListener('click', () => {
          chipsTipo.forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
        });
      });
    } catch (e) {}
  }

  function inicializarFiltrosYOrden() {
    try {
      const botonesFiltro = document.querySelectorAll('.muro-filtro-btn');
      botonesFiltro.forEach(btn => {
        btn.addEventListener('click', () => {
          botonesFiltro.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          filtroActual = btn.getAttribute('data-filtro');
          paginaActual = 1;
          cargarYRenderizarMuro();
        });
      });

      const selectOrden = document.getElementById('muro-select-orden');
      if (selectOrden) {
        selectOrden.addEventListener('change', () => {
          ordenActual = selectOrden.value;
          paginaActual = 1;
          cargarYRenderizarMuro();
        });
      }
    } catch (e) {}
  }

  function obtenerMensajesAlmacenados() {
    try {
      let locales = JSON.parse(localStorage.getItem('fragmento_muro_mensajes'));
      if (!locales || !Array.isArray(locales) || locales.length === 0) {
        return MENSAJES_SEMILLA;
      }
      return locales;
    } catch (e) {
      return MENSAJES_SEMILLA;
    }
  }

  function guardarMensajesAlmacenados(mensajes) {
    try {
      localStorage.setItem('fragmento_muro_mensajes', JSON.stringify(mensajes));
    } catch (e) {}
  }

  // Validación de coherencia para nuevas publicaciones
  function esTextoCoherente(texto) {
    const palabras = texto.trim().split(/\s+/);
    if (palabras.length < 3) return false;
    
    // Rechaza cadenas de texto interminables sin espacios (teclazo aleatorio)
    const tienePalabraInfinita = palabras.some(p => p.length > 15);
    if (tienePalabraInfinita) return false;

    // Rechaza repetición de letras consecutivas
    const tieneSpamLetras = /(.)\1{4,}/.test(texto);
    if (tieneSpamLetras) return false;

    return true;
  }

  window.muroManejarEnvio = function(event) {
    try {
      event.preventDefault();
      const hpField = document.getElementById('muro-hp-field');
      if (hpField && hpField.value !== '') return;

      const ultimoEnvio = localStorage.getItem('fragmento_muro_ultimo_envio');
      const ahora = Date.now();
      if (ultimoEnvio && (ahora - parseInt(ultimoEnvio, 10) < 60000)) {
        mostrarFeedbackMuro('Por favor espera 60 segundos antes de publicar otro fragmento.', 'error');
        return;
      }

      const enviosHoyKey = 'fragmento_muro_envios_hoy';
      const fechaHoy = new Date().toDateString();
      let registroHoy = JSON.parse(localStorage.getItem(enviosHoyKey)) || { fecha: fechaHoy, count: 0 };
      if (registroHoy.fecha !== fechaHoy) {
        registroHoy = { fecha: fechaHoy, count: 0 };
      }
      if (registroHoy.count >= 3) {
        mostrarFeedbackMuro('Has alcanzado el límite máximo de 3 publicaciones por día.', 'error');
        return;
      }

      const chipActivo = document.querySelector('.muro-chip-tipo.active');
      const tipo = chipActivo ? chipActivo.getAttribute('data-tipo') : 'Pensé en dejarlo';

      const textarea = document.getElementById('muro-input-texto');
      const texto = textarea ? textarea.value.trim() : '';

      if (texto.length < 40 || texto.length > 600) {
        mostrarFeedbackMuro('El fragmento debe tener entre 40 y 600 caracteres.', 'error');
        return;
      }

      if (!esTextoCoherente(texto)) {
        mostrarFeedbackMuro('Por favor escribe un mensaje coherente con oraciones y sentido.', 'error');
        return;
      }

      const textoLower = texto.toLowerCase();
      const tieneRiesgo = PALABRAS_RIESGO.some(palabra => textoLower.includes(palabra));
      if (tieneRiesgo) {
        mostrarFeedbackMuro('⚠️ Si estás pasando por un momento muy difícil, no estás solo(a). Por favor comunícate de inmediato con la Línea 106 (salud mental, gratuita, 24 horas) o marca al 123.', 'error');
        return;
      }

      const tieneDatosPersonales = /(@|\b\d{7,}\b|http|www|\.com|\.co|whatsapp|instagram|tiktok)/i.test(texto);
      const tieneGroserias = GROSERIAS.some(g => textoLower.includes(g));

      if (tieneDatosPersonales || tieneGroserias) {
        mostrarFeedbackMuro('Tu mensaje contiene datos de contacto, redes o términos no permitidos.', 'error');
        return;
      }

      const tangramInput = document.querySelector('input[name="tangram"]:checked');
      const tangram = tangramInput ? tangramInput.value : 'triangulo';

      const nuevoFragmento = {
        id: 'user-' + Date.now(),
        tipo: tipo,
        texto: texto,
        tangram: tangram,
        acompanados: 0,
        fecha: new Date().toISOString(),
        origen: 'usuario',
        estado: 'pendiente'
      };

      let mensajes = obtenerMensajesAlmacenados();
      mensajes.unshift(nuevoFragmento);
      guardarMensajesAlmacenados(mensajes);

      localStorage.setItem('fragmento_muro_ultimo_envio', ahora.toString());
      registroHoy.count++;
      localStorage.setItem(enviosHoyKey, JSON.stringify(registroHoy));

      if (textarea) textarea.value = '';
      const charCounter = document.getElementById('muro-current-chars');
      if (charCounter) charCounter.textContent = '0';

      const checkRevisado = document.getElementById('muro-check-revisado');
      if (checkRevisado) checkRevisado.checked = false;

      mostrarFeedbackMuro('¡Fragmento enviado con éxito! Está en revisión y tú puedes verlo etiquetado como "En revisión".', 'success');
      cargarYRenderizarMuro();
    } catch (e) {}
  };

  function mostrarFeedbackMuro(mensaje, tipo) {
    try {
      const feedback = document.getElementById('muro-form-feedback');
      if (!feedback) return;
      feedback.textContent = mensaje;
      feedback.className = `muro-form-feedback ${tipo}`;
      feedback.classList.remove('muro-oculto');
      setTimeout(() => {
        feedback.classList.add('muro-oculto');
      }, 7000);
    } catch (e) {}
  }

  function cargarYRenderizarMuro() {
    try {
      const mensajes = obtenerMensajesAlmacenados();
      const grid = document.getElementById('muro-grid-tarjetas');
      if (!grid) return;
      grid.innerHTML = '';

      let filtrados = mensajes.filter(m => {
        if (m.reportes && m.reportes >= 3) return false;
        if (m.estado === 'pendiente' && m.origen !== 'usuario') return false;
        if (filtroActual !== 'todos' && m.tipo !== filtroActual) return false;
        return true;
      });

      if (ordenActual === 'recientes') {
        filtrados.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
      } else if (ordenActual === 'acompanados') {
        filtrados.sort((a, b) => b.acompanados - a.acompanados);
      }

      actualizarContadoresMuro(mensajes);

      const totalMostrar = paginaActual * porPagina;
      const visibles = filtrados.slice(0, totalMostrar);

      if (visibles.length === 0) {
        const p = document.createElement('p');
        p.textContent = 'No hay fragmentos en esta categoría todavía.';
        p.style.gridColumn = '1 / -1';
        p.style.textAlign = 'center';
        p.style.color = '#888';
        grid.appendChild(p);
      } else {
        visibles.forEach(item => {
          const card = crearTarjetaMuroDOM(item);
          grid.appendChild(card);
        });
      }

      const btnVerMas = document.getElementById('muro-btn-ver-mas');
      if (btnVerMas) {
        if (totalMostrar >= filtrados.length) {
          btnVerMas.style.display = 'none';
        } else {
          btnVerMas.style.display = 'inline-block';
        }
      }
    } catch (e) {}
  }

  window.muroCargarMas = function() {
    paginaActual++;
    cargarYRenderizarMuro();
  };

  function actualizarContadoresMuro(mensajes) {
    try {
      const numFrag = document.getElementById('muro-count-frag');
      const numApo = document.getElementById('muro-count-apo');

      const totalFrag = mensajes.length;
      const totalApo = mensajes.reduce((acc, m) => acc + (m.acompanados || 0), 0);

      if (numFrag) animarConteo(numFrag, totalFrag);
      if (numApo) animarConteo(numApo, totalApo);
    } catch (e) {}
  }

  function animarConteo(elemento, objetivo) {
    let actual = 0;
    const incremento = Math.max(1, Math.floor(objetivo / 20));
    const timer = setInterval(() => {
      actual += incremento;
      if (actual >= objetivo) {
        actual = objetivo;
        clearInterval(timer);
      }
      elemento.textContent = actual.toLocaleString();
    }, 30);
  }

  function crearTarjetaMuroDOM(item) {
    const article = document.createElement('article');
    article.className = `muro-card tangram-${item.tangram || 'triangulo'}`;
    if (item.estado === 'pendiente') {
      article.classList.add('en-revision');
    }
    article.setAttribute('data-id', item.id);

    const header = document.createElement('div');
    header.className = 'muro-card-header';

    const tagTipo = document.createElement('span');
    tagTipo.className = 'muro-card-tag';
    tagTipo.textContent = item.tipo;
    header.appendChild(tagTipo);

    if (item.estado === 'pendiente') {
      const tagRevision = document.createElement('span');
      tagRevision.className = 'muro-card-revision';
      tagRevision.textContent = 'En revisión';
      header.appendChild(tagRevision);
    } else if (item.origen === 'equipo') {
      const tagEquipo = document.createElement('span');
      tagEquipo.className = 'muro-card-equipo';
      tagEquipo.textContent = 'Equipo FRAGMENTO';
      header.appendChild(tagEquipo);
    }

    article.appendChild(header);

    const pTexto = document.createElement('p');
    pTexto.className = 'muro-card-texto';
    const esLargo = item.texto.length > 220;
    const textoMostrable = esLargo ? item.texto.substring(0, 210) + '...' : item.texto;
    pTexto.textContent = textoMostrable;
    article.appendChild(pTexto);

    if (esLargo) {
      const btnLeerMas = document.createElement('button');
      btnLeerMas.className = 'muro-btn-leermas';
      btnLeerMas.textContent = 'Leer más';
      btnLeerMas.addEventListener('click', () => {
        pTexto.textContent = item.texto;
        btnLeerMas.remove();
      });
      article.appendChild(btnLeerMas);
    }

    const footer = document.createElement('div');
    footer.className = 'muro-card-footer';

    const btnAcompanar = document.createElement('button');
    btnAcompanar.className = 'muro-btn-reaccion';
    btnAcompanar.textContent = `❤️ Me identifico (${item.acompanados})`;
    
    const reaccionKey = `muro_reaccion_${item.id}`;
    if (localStorage.getItem(reaccionKey)) {
      btnAcompanar.classList.add('reaccionado');
    }

    btnAcompanar.addEventListener('click', () => {
      if (!localStorage.getItem(reaccionKey)) {
        item.acompanados++;
        localStorage.setItem(reaccionKey, 'true');
        btnAcompanar.classList.add('reaccionado');
        btnAcompanar.textContent = `❤️ Me identifico (${item.acompanados})`;
        actualizarMensajeAlmacenado(item);
        actualizarContadoresMuro(obtenerMensajesAlmacenados());
      }
    });

    footer.appendChild(btnAcompanar);

    const btnReportar = document.createElement('button');
    btnReportar.className = 'muro-btn-reportar';
    btnReportar.textContent = 'Reportar';
    btnReportar.addEventListener('click', () => {
      item.reportes = (item.reportes || 0) + 1;
      actualizarMensajeAlmacenado(item);
      cargarYRenderizarMuro();
    });
    footer.appendChild(btnReportar);

    article.appendChild(footer);

    return article;
  }

  function actualizarMensajeAlmacenado(itemActualizado) {
    try {
      let mensajes = obtenerMensajesAlmacenados();
      mensajes = mensajes.map(m => m.id === itemActualizado.id ? itemActualizado : m);
      guardarMensajesAlmacenados(mensajes);
    } catch (e) {}
  }

})();