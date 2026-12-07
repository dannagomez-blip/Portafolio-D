/* ==========================================================
   FRAGMENTO — SIMULADOR GAMIFICADO DE DECISIONES (simulador.js)
   ========================================================== */

(function () {
  'use strict';

  // 6 Historias con sus 10 pasos completos e intactos
  const HISTORIAS_SIMULADOR = {
    historia1: {
      tag: "ESCENARIO 01",
      titulo: "La Presión Social y Familiar",
      descripcion: "Sientes el peso constante de las expectativas de tu familia y entorno sobre qué debes estudiar y qué éxito aparentar.",
      pasos: [
        {
          texto: "Es domingo en la cena familiar. Tus tíos y tus padres discuten sobre el prestigio de las carreras tradicionales y cuánto dinero ganan los egresados.",
          opciones: [
            { texto: "Defender tu verdadera vocación artística y creativa.", siguiente: 2 },
            { texto: "Guardar silencio y asentir para evitar discusiones en la mesa.", siguiente: 3 }
          ]
        },
        {
          texto: "Al día siguiente en la facultad, te abruma la comparación constante con tus compañeros que parecen tenerlo todo resuelto.",
          opciones: [
            { texto: "Hablar con un orientador sobre tu nivel de ansiedad.", siguiente: 4 },
            { texto: "Aislarte en la biblioteca y exigirte el doble para destacar.", siguiente: 5 }
          ]
        },
        {
          texto: "Prefieres mantener la paz familiar, pero sientes que estás estudiando una máscara que no te pertenece.",
          opciones: [
            { texto: "Buscar un espacio a solas para dibujar y reconectar contigo.", siguiente: 5 },
            { texto: "Asumir que la vida es así y resignarte a cumplir expectativas.", siguiente: 6 }
          ]
        },
        {
          texto: "El orientador te escucha y te recuerda que tu salud mental vale más que cualquier título forzado.",
          opciones: [
            { texto: "Decidir abrir tu corazón con tus padres este fin de semana.", siguiente: 7 },
            { texto: "Tomar talleres artísticos extracurriculares en secreto.", siguiente: 6 }
          ]
        },
        {
          texto: "La autoexigencia te pasa factura: insomnio, fatiga crónica y falta de concentración en tus entregas.",
          opciones: [
            { texto: "Bajar el ritmo de estudio y priorizar tu descanso nocturno.", siguiente: 7 },
            { texto: "Tomar bebidas energizantes para rendir en las entregas nocturnas.", siguiente: 8 }
          ]
        },
        {
          texto: "Sientes que el tiempo se agota y que cada semestre en esta carrera es un año perdido de tu verdadera esencia.",
          opciones: [
            { texto: "Investigar los procesos de traslado interno a otra carrera.", siguiente: 8 },
            { texto: "Continuar por inercia esperando que el gusto llegue solo.", siguiente: 9 }
          ]
        },
        {
          texto: "Te atreves a hablar con tus padres con la verdad en la mesa. La reacción inicial es de sorpresa y silencio.",
          opciones: [
            { texto: "Mantener una postura firme pero calmada explicando tus razones.", siguiente: 9 },
            { texto: "Aceptar sus reproches y dar marcha atrás en la conversación.", siguiente: 10 }
          ]
        },
        {
          texto: "El cuerpo te obliga a detenerte: sufres un episodio fuerte de ansiedad antes de una exposición clave.",
          opciones: [
            { texto: "Pedir ayuda médica inmediata y comunicar tu situación a la facultad.", siguiente: 10 },
            { texto: "Ocultar el malestar e intentar exponer a pesar de todo.", siguiente: 10 }
          ]
        },
        {
          texto: "Tus padres logran entender que tu felicidad y tu salud mental son más importantes que el qué dirán.",
          opciones: [
            { texto: "Agradecer su apoyo y empezar a planificar tu transición vocacional.", siguiente: 10 },
            { texto: "Sentir culpa por haberles generado preocupación.", siguiente: 10 }
          ]
        },
        {
          texto: "Has llegado al final de este escenario. Comprendes que complacer a los demás a costa de tu bienestar apaga tu propia luz. Es momento de elegirte.",
          opciones: []
        }
      ]
    },
    historia2: {
      tag: "ESCENARIO 02",
      titulo: "Elegí Mal mi Carrera",
      descripcion: "Pasan los semestres y te das cuenta de que el plan de estudios no tiene nada que ver con lo que imaginabas.",
      pasos: [
        {
          texto: "Estás en clase de una materia técnica que detestas profundamente. Miras el tablero y sientes un vacío enorme.",
          opciones: [
            { texto: "Cerrar el cuaderno y salir a caminar para despejar la mente.", siguiente: 2 },
            { texto: "Continuar tomando apuntes mecánicamente sin prestar atención real.", siguiente: 3 }
          ]
        },
        {
          texto: "Conversas con compañeros avanzados y descubres que el campo laboral real de esta carrera tampoco te motiva.",
          opciones: [
            { texto: "Investigar mallas curriculares de otras facultades afines al arte.", siguiente: 4 },
            { texto: "Pensar que ya es muy tarde para cambiar de rumbo y perder el tiempo.", siguiente: 5 }
          ]
        },
        {
          texto: "El semestre avanza y las calificaciones bajan porque ya no le encuentras sentido a las lecturas ni a los parciales.",
          opciones: [
            { texto: "Acudir a bienestar universitario en busca de orientación vocacional.", siguiente: 4 },
            { texto: "Faltar a clases de forma recurrente por desmotivación.", siguiente: 6 }
          ]
        },
        {
          texto: "El orientador te muestra que un cambio de carrera no es un fracaso, sino un desvío necesario hacia tu verdadero destino.",
          opciones: [
            { texto: "Asesorarte sobre homologación de créditos y admisiones.", siguiente: 7 },
            { texto: "Temer la reacción de tu familia ante el costo de un cambio.", siguiente: 6 }
          ]
        },
        {
          texto: "La frustración se acumula en casa. Sientes que decepcionaste a quienes confiaron en tu ingreso a la universidad.",
          opciones: [
            { texto: "Preparar argumentos claros y sinceros sobre tu bienestar futuro.", siguiente: 7 },
            { texto: "Guardar el secreto por temor y continuar sufriendo en silencio.", siguiente: 8 }
          ]
        },
        {
          texto: "Te encuentras al borde de la deserción total; la idea de abandonar los estudios por completo ronda tu cabeza.",
          opciones: [
            { texto: "Hacer una pausa académica (semestre en blanco) para replantearte todo.", siguiente: 8 },
            { texto: "Dejar la universidad sin mirar atrás y encerrarte en casa.", siguiente: 9 }
          ]
        },
        {
          texto: "Presentas tu examen de admisión para la carrera de tus sueños, sintiendo mariposas en el estómago por primera vez en años.",
          opciones: [
            { texto: "Confiar en tu preparación y en tu renovada pasión creativa.", siguiente: 9 },
            { texto: "Dudar de tus capacidades por el tiempo invertido en lo anterior.", siguiente: 10 }
          ]
        },
        {
          texto: "Logras el aval para reorientar tu camino formativo. El peso en tus hombros comienza a disiparse.",
          opciones: [
            { texto: "Cerrar ciclos con la antigua carrera de forma madura.", siguiente: 10 },
            { texto: "Mirar atrás con resentimiento por el tiempo pasado.", siguiente: 10 }
          ]
        },
        {
          texto: "Inicias tu primer día en la nueva carrera. El ambiente, las personas y los temas por fin resuenan contigo.",
          opciones: [
            { texto: "Disfrutar el proceso de aprendizaje con entusiasmo genuino.", siguiente: 10 },
            { texto: "Mantener la guardia alta por si acaso vuelves a equivocarte.", siguiente: 10 }
          ]
        },
        {
          texto: "Llegaste al final del escenario. Equivocarse de camino no es rendirse; es tener la valentía de recalcular hacia donde late tu vocación.",
          opciones: []
        }
      ]
    },
    historia3: {
      tag: "ESCENARIO 03",
      titulo: "Trabajar y Estudiar al Mismo Tiempo",
      descripcion: "El factor económico te obliga a buscar empleo de medio tiempo o tiempo completo, colapsando tus horas de descanso.",
      pasos: [
        {
          texto: "Son las 6:00 a.m. Duermes apenas cuatro horas y tu cuerpo apenas puede sostenerse en pie para ir a la oficina antes de la universidad.",
          opciones: [
            { texto: "Tomar un café cargado y seguir adelante con la jornada doble.", siguiente: 2 },
            { texto: "Evaluar si puedes negociar tus horarios laborales con tu jefe.", siguiente: 3 }
          ]
        },
        {
          texto: "En el trabajo te exigen horas extra no remuneradas bajo la amenaza de perder el puesto que sostiene tus gastos.",
          opciones: [
            { texto: "Aceptar las exigencias por miedo a quedarte sin ingresos.", siguiente: 4 },
            { texto: "Exigir respeto por tus horarios académicos acordados previamente.", siguiente: 5 }
          ]
        },
        {
          texto: "Tu jefe comprende tu situación estudiantil y te otorga cierta flexibilidad en las semanas de parciales.",
          opciones: [
            { texto: "Organizar un cronograma estricto para cumplir con ambas responsabilidades.", siguiente: 6 },
            { texto: "Confiar en tu memoria y descuidar la planificación previa.", siguiente: 5 }
          ]
        },
        {
          texto: "El agotamiento extremo empieza a afectar tu rendimiento laboral cometiendo errores simples que generan llamados de atención.",
          opciones: [
            { texto: "Hablar con profesores de la universidad para solicitar prórrogas justas.", siguiente: 6 },
            { texto: "Ocultar tu cansancio y trabajar el doble de horas los fines de semana.", siguiente: 7 }
          ]
        },
        {
          texto: "Tus calificaciones caen drásticamente. Piensas que es imposible sostener el ritmo de ambas actividades.",
          opciones: [
            { texto: "Reducir la carga de materias matriculadas este semestre.", siguiente: 7 },
            { texto: "Abandonar definitivamente el trabajo y arriesgar tu estabilidad económica.", siguiente: 8 }
          ]
        },
        {
          texto: "Encuentras un equilibrio frágil pero sostenible. Aprendes a decir 'no' a planes sociales para priorizar el descanso.",
          opciones: [
            { texto: "Mantener los hábitos de autocuidado y descanso riguroso.", siguiente: 9 },
            { texto: "Descuidar el sueño los fines de semana por recuperar vida social.", siguiente: 8 }
          ]
        },
        {
          texto: "La presión financiera cede un poco gracias a un pequeño subsidio educativo al que lograste postularte.",
          opciones: [
            { texto: "Destinar ese respiro económico a reducir tus horas laborales.", siguiente: 9 },
            { texto: "Ahorrar cada centavo por si surge otra emergencia.", siguiente: 10 }
          ]
        },
        {
          texto: "Un imprevisto médico en la familia tambalea todo tu presupuesto y tu capacidad de concentración.",
          opciones: [
            { texto: "Apoyarte en tu red familiar y buscar redes de apoyo solidarias.", siguiente: 10 },
            { texto: "Asumir toda la carga financiera tú solo en silencio.", siguiente: 10 }
          ]
        },
        {
          texto: "Superas la semana más difícil del semestre manteniendo el empleo y aprobando tus materias.",
          opciones: [
            { texto: "Reconocer tu enorme resiliencia y capacidad de organización.", siguiente: 10 },
            { texto: "Sentir que en cualquier momento volverás a colapsar.", siguiente: 10 }
          ]
        },
        {
          texto: "Has finalizado el escenario. Trabajar y estudiar es una maratón de resistencia; recuerda que tu salud no es negociable.",
          opciones: []
        }
      ]
    },
    historia4: {
      tag: "ESCENARIO 04",
      titulo: "Aislamiento y Falta de Redes de Apoyo",
      descripcion: "Te sientes solo en la ciudad o en el campus; nadie parece entender tus inquietudes ni tus silencios.",
      pasos: [
        {
          texto: "Llegas a la cafetería de la universidad y todos parecen tener grupos consolidados mientras tú comes en una mesa sola.",
          opciones: [
            { texto: "Acercarte a saludar a alguien en el taller de proyectos.", siguiente: 2 },
            { texto: "Ponerte los audífonos y aislarte mirando el teléfono móvil.", siguiente: 3 }
          ]
        },
        {
          texto: "Intercambias un par de palabras con una compañera sobre los materiales de la clase y notas buena disposición.",
          opciones: [
            { texto: "Proponer armar un grupo de estudio para el próximo parcial.", siguiente: 4 },
            { texto: "Despedirte rápidamente por timidez y pena.", siguiente: 3 }
          ]
        },
        {
          texto: "Los días pasan sin hablar con prácticamente nadie más allá de lo estrictamente académico. La soledad pesa.",
          opciones: [
            { texto: "Inscribirte en un club estudiantil de fotografía o cine.", siguiente: 5 },
            { texto: "Asumir que tú no encajas en los ambientes universitarios.", siguiente: 6 }
          ]
        },
        {
          texto: "El grupo de estudio se consolida y descubres que otros compañeros también se sienten inseguros y solos.",
          opciones: [
            { texto: "Compartir tus dudas abiertamente y crear un espacio seguro.", siguiente: 7 },
            { texto: "Guardar las apariencias fingiendo que todo va perfecto en tu vida.", siguiente: 6 }
          ]
        },
        {
          texto: "El club creativo te abre las puertas a personas con tus mismas pasiones visuales y sonoras.",
          opciones: [
            { texto: "Proponer un mini proyecto colaborativo audiovisual.", siguiente: 7 },
            { texto: "Participar de oyente sin involucrarte demasiado.", siguiente: 8 }
          ]
        },
        {
          texto: "La sensación de no pertenecer te hace plantearte abandonar la institución y buscar otro rumbo.",
          opciones: [
            { texto: "Buscar ayuda psicológica en el campus para hablar de tu soledad.", siguiente: 8 },
            { texto: "Encerrarte en tu habitación y dejar de asistir a clases presenciales.", siguiente: 9 }
          ]
        },
        {
          texto: "Compartir un café y confidencias con tus nuevos amigos te devuelve la ilusión por habitar el espacio universitario.",
          opciones: [
            { texto: "Fortalecer esos vínculos organizando salidas culturales los fines de semana.", siguiente: 10 },
            { texto: "Mantener la relación únicamente dentro de las horas de clase.", siguiente: 10 }
          ]
        },
        {
          texto: "Notas que cuando ayudas a otros compañeros con sus dudas, tu propia confianza se eleva notablemente.",
          opciones: [
            { texto: "Ofrecerte como tutor voluntario en la facultad.", siguiente: 10 },
            { texto: "Concentrarte solo en tus propias notas.", siguiente: 10 }
          ]
        },
        {
          texto: "Te das cuenta de que la universidad no son solo aulas y exámenes, sino las conexiones humanas que te salvan.",
          opciones: [
            { texto: "Agradecer a quienes te tendieron la mano cuando más lo necesitabas.", siguiente: 10 },
            { texto: "Disfrutar de tu independencia sin depender de nadie.", siguiente: 10 }
          ]
        },
        {
          texto: "Llegaste al final. La soledad estudiantil duele, pero construir tu propia red de apoyo transforma por completo tu experiencia.",
          opciones: []
        }
      ]
    },
    historia5: {
      tag: "ESCENARIO 05",
      titulo: "Crisis Financiera e Inseguridad Económica",
      descripcion: "El pago de la matrícula y los materiales de producción se vuelve insostenible para tu economía familiar.",
      pasos: [
        {
          texto: "Revisas tu cuenta bancaria y te das cuenta de que no alcanza para cubrir la próxima cuota de la matrícula.",
          opciones: [
            { texto: "Acercarte a bienestar estudiantil a solicitar un auxilio financiero.", siguiente: 2 },
            { texto: "Entrar en pánico y pensar en abandonar la carrera de inmediato.", siguiente: 3 }
          ]
        },
        {
          texto: "En admisiones te informan sobre opciones de financiación blanda y plazos extraordinarios de pago.",
          opciones: [
            { texto: "Consignar los documentos requeridos de inmediato con ayuda de tu familia.", siguiente: 4 },
            { texto: "Dudar de si podrás cumplir con las cuotas mensuales del crédito.", siguiente: 5 }
          ]
        },
        {
          texto: "El estrés financiero te quita el sueño. Sientes que un problema de dinero va a truncar tus sueños profesionales.",
          opciones: [
            { texto: "Buscar emprendimientos de corta duración o venta de servicios digitales.", siguiente: 5 },
            { texto: "Culparte por los apuros económicos de tu hogar.", siguiente: 6 }
          ]
        },
        {
          texto: "Te aprueban un alivio financiero parcial que te permite matricularte para este periodo crítico.",
          opciones: [
            { texto: "Reducir gastos superfluos y armar un presupuesto mensual estricto.", siguiente: 7 },
            { texto: "Descuidar tus finanzas confiando en que el próximo semestre se resolverá solo.", siguiente: 6 }
          ]
        },
        {
          texto: "Comienzas a ofrecer pequeños trabajos de edición de video y diseño gráfico para cubrir tus materiales de estudio.",
          opciones: [
            { texto: "Gestionar tus tiempos para que los encargos no desplacen tus entregas.", siguiente: 7 },
            { texto: "Aceptar tantos proyectos que terminas agotando tus horas de estudio.", siguiente: 8 }
          ]
        },
        {
          texto: "La situación en casa sigue tensa y tus padres sugieren que congeles el semestre para ahorrar.",
          opciones: [
            { texto: "Negociar una pausa temporal manteniendo tu vínculo con la institución.", siguiente: 8 },
            { texto: "Aceptar la retirada definitiva del sistema educativo.", siguiente: 9 }
          ]
        },
        {
          texto: "Logras equilibrar tus ingresos independientes con tus materias principales, ganando autonomía financiera.",
          opciones: [
            { texto: "Destinar un porcentaje al ahorro de emergencias educativas.", siguiente: 10 },
            { texto: "Gastar las ganancias en caprichos inmediatos.", siguiente: 10 }
          ]
        },
        {
          texto: "Un cliente importante te felicita por la calidad de tu trabajo visual, validando tu talento en el mercado.",
          opciones: [
            { texto: "Usar ese reconocimiento para cobrar tarifas justas por tu labor.", siguiente: 10 },
            { texto: "Minimizar tu logro por síndrome del impostor.", siguiente: 10 }
          ]
        },
        {
          texto: "Pagas tu cuota estudiantil a tiempo por primera vez con el fruto de tu propio esfuerzo.",
          opciones: [
            { texto: "Celebrar este gran hito de independencia y perseverancia.", siguiente: 10 },
            { texto: "Seguir con la rutina sin darle importancia.", siguiente: 10 }
          ]
        },
        {
          texto: "Fin del escenario. La crisis económica es un obstáculo gigante, pero tu ingenio y las redes institucionales pueden abrir caminos.",
          opciones: []
        }
      ]
    },
    historia6: {
      tag: "ESCENARIO 06",
      titulo: "Salud Mental y Burnout Académico",
      descripcion: "El desgaste emocional acumulado, las desveladas y la presión te llevan al límite del colapso.",
      pasos: [
        {
          texto: "Abres tu laptop para editar un video y sientes un llanto repentino sin motivo aparente. Estás completamente agotado.",
          opciones: [
            { texto: "Cerrar la pantalla, acostarte y permitirte llorar y descansar.", siguiente: 2 },
            { texto: "Obligarte a continuar trabajando bajo efectos de la cafeína.", siguiente: 3 }
          ]
        },
        {
          texto: "Al día siguiente acudes a la línea de atención en salud mental de la institución buscando un salvavidas.",
          opciones: [
            { texto: "Asistir puntualmente a las sesiones terapéuticas programadas.", siguiente: 4 },
            { texto: "Asistir a la primera cita y no volver por pena o falta de tiempo.", siguiente: 3 }
          ]
        },
        {
          texto: "El colapso físico se manifiesta con migrañas constantes y pérdida de apetito. El cuerpo grita lo que callas.",
          opciones: [
            { texto: "Visitar a un médico general y solicitar incapacidad médica justificada.", siguiente: 5 },
            { texto: "Tomar analgésicos fuertes sin receta y seguir asistiendo a clase.", siguiente: 6 }
          ]
        },
        {
          texto: "La terapeuta te diagnostica burnout académico severo y te receta una pausa obligatoria en tus actividades.",
          opciones: [
            { texto: "Hablar con tus profesores presentando tu certificado médico.", siguiente: 7 },
            { texto: "Ocultar el diagnóstico a la facultad por miedo a perder la beca o el semestre.", siguiente: 6 }
          ]
        },
        {
          texto: "Los docentes muestran empatía y te conceden extensiones razonables para tus entregas pendientes.",
          opciones: [
            { texto: "Establecer una rutina diaria con pausas activas y sueño reparador.", siguiente: 7 },
            { texto: "Aprovechar el tiempo extra para volver a exigirte al 200%.", siguiente: 8 }
          ]
        },
        {
          texto: "El aislamiento empeora tu estado anímico. Te encierras en tu cuarto a oscuras sin ganas de ver la luz del sol.",
          opciones: [
            { texto: "Pedir a un familiar o amigo cercano que te visite y te acompañe.", siguiente: 8 },
            { texto: "Esperar que la tormenta pase sola sin pedir ayuda a nadie.", siguiente: 9 }
          ]
        },
        {
          texto: "Comienzas a notar pequeños destellos de energía y disfrute al realizar actividades sencillas sin la presión de calificar.",
          opciones: [
            { texto: "Valorar el proceso por encima de la perfección académica.", siguiente: 10 },
            { texto: "Sentir culpa por no estar produciendo todo el tiempo.", siguiente: 10 }
          ]
        },
        {
          texto: "Aprendes a poner límites claros entre tu vida personal y tus responsabilidades académicas o laborales.",
          opciones: [
            { texto: "Respetar tus horas de sueño sagradas sin excepciones.", siguiente: 10 },
            { texto: "Volver gradualmente a los malos hábitos de desvelo.", siguiente: 10 }
          ]
        },
        {
          texto: "Recuperas la sonrisa y la pasión por crear historias. Comprendes que tu salud es la base de todo lo demás.",
          opciones: [
            { texto: "Aceptar que está bien no poder con todo siempre.", siguiente: 10 },
            { texto: "Vigilar constantemente tus niveles de estrés para no recaer.", siguiente: 10 }
          ]
        },
        {
          texto: "Fin del escenario. El burnout no es una medalla de honor; cuidarse a uno mismo es el acto más revolucionario que existe.",
          opciones: []
        }
      ]
    }
  };

  let historiaActualKey = null;
  let pasoActualIndex = 0;
  let audioFadeInterval = null; // Control global para el desvanecimiento de volumen

  // Inyectar formas flotantes traslúcidas de fondo en los modales e interfaz POV
  function asegurarElementosFondo(contenedor) {
    if (!contenedor.querySelector('.sim-floating-shapes')) {
      const shapesBox = document.createElement('div');
      shapesBox.className = 'sim-floating-shapes';
      shapesBox.innerHTML = `
        <div class="sim-f-shape s1"></div>
        <div class="sim-f-shape s2"></div>
        <div class="sim-f-shape s3"></div>
      `;
      contenedor.appendChild(shapesBox);
    }
  }

  // Reproductor de audio flotante (icono de música abajo a la derecha)
  function asegurarReproductorAudio(contenedor) {
    if (!contenedor.querySelector('.sim-audio-float-wrapper')) {
      const audioWrapper = document.createElement('div');
      audioWrapper.className = 'sim-audio-float-wrapper';
      audioWrapper.innerHTML = `
        <button type="button" class="sim-audio-float-btn" title="Reproducir / Pausar música" onclick="toggleMusicaFondo(this)">
          🎵
        </button>
      `;
      contenedor.appendChild(audioWrapper);
    }
  }

  // Función global para alternar play/pause con degradado suave (Fade-In / Fade-Out)
  window.toggleMusicaFondo = function(btn) {
    const audio = document.getElementById('audio-simulador');
    if (!audio) return;

    // Limpiar cualquier transición previa de volumen
    if (audioFadeInterval) {
      clearInterval(audioFadeInterval);
      audioFadeInterval = null;
    }

    // Si está pausado, ejecutamos Fade-In
    if (audio.paused) {
      audio.volume = 0;
      audio.play().then(() => {
        btn.classList.add('playing');
        btn.textContent = '🔊';

        let stepTime = 50;
        let duration = 1500; // 1.5 segundos de duración
        let steps = duration / stepTime;
        let volumeIncrement = 1 / steps;

        audioFadeInterval = setInterval(() => {
          if (audio.volume + volumeIncrement < 1) {
            audio.volume += volumeIncrement;
          } else {
            audio.volume = 1;
            clearInterval(audioFadeInterval);
            audioFadeInterval = null;
          }
        }, stepTime);

      }).catch(e => {
        console.error("Error al reproducir el audio:", e);
      });
    } 
    // Si está sonando, ejecutamos Fade-Out antes de pausar
    else {
      let stepTime = 50;
      let duration = 1500; // 1.5 segundos de duración
      let steps = duration / stepTime;
      let volumeDecrement = audio.volume / steps;

      audioFadeInterval = setInterval(() => {
        if (audio.volume - volumeDecrement > 0) {
          audio.volume -= volumeDecrement;
        } else {
          audio.volume = 0;
          audio.pause();
          clearInterval(audioFadeInterval);
          audioFadeInterval = null;

          btn.classList.remove('playing');
          btn.textContent = '🎵';
        }
      }, stepTime);
    }
  };

  window.abrirSimModal = function(key, imgSrc) {
    try {
      if (!HISTORIAS_SIMULADOR[key]) return;
      historiaActualKey = key;
      const historia = HISTORIAS_SIMULADOR[key];

      const tagEl = document.getElementById('sim-modal-tag');
      const tituloEl = document.getElementById('sim-modal-titulo');
      const descEl = document.getElementById('sim-modal-descripcion');
      const previewEl = document.getElementById('sim-modal-preview');
      const imgModalEl = document.getElementById('sim-modal-img');
      const contenidoModal = previewEl ? previewEl.querySelector('.sim-modal-contenido') : null;

      if (tagEl) tagEl.textContent = historia.tag;
      if (tituloEl) tituloEl.textContent = historia.titulo;
      if (descEl) descEl.textContent = historia.descripcion;
      
      if (imgModalEl && imgSrc) {
        imgModalEl.src = imgSrc;
        imgModalEl.alt = historia.titulo;
      }

      if (contenidoModal) {
        asegurarElementosFondo(contenidoModal);
        asegurarReproductorAudio(contenidoModal);
      }

      if (previewEl) previewEl.classList.remove('sim-oculto');
    } catch (e) {}
  };

  window.cerrarSimModal = function() {
    try {
      const previewEl = document.getElementById('sim-modal-preview');
      if (previewEl) previewEl.classList.add('sim-oculto');
    } catch (e) {}
  };

  window.iniciarExperienciaPOV = function() {
    try {
      window.cerrarSimModal();
      pasoActualIndex = 0;
      const interfaz = document.getElementById('sim-interfaz-pov');
      const povContenido = interfaz ? interfaz.querySelector('.sim-pov-contenido') : null;
      
      if (povContenido) {
        asegurarElementosFondo(povContenido);
        asegurarReproductorAudio(povContenido);
      }

      if (interfaz) interfaz.classList.remove('sim-oculto');
      renderizarPasoPOV();
    } catch (e) {}
  };

  window.salirPOV = function() {
    try {
      const interfaz = document.getElementById('sim-interfaz-pov');
      if (interfaz) interfaz.classList.add('sim-oculto');
      
      // Aplicar Fade-Out al salir del POV si el audio está sonando
      const audio = document.getElementById('audio-simulador');
      const botonesAudio = document.querySelectorAll('.sim-audio-float-btn');
      
      if (audio && !audio.paused) {
        if (audioFadeInterval) { clearInterval(audioFadeInterval); }
        
        let stepTime = 40;
        let duration = 1000; // 1 segundo de desvanecimiento
        let steps = duration / stepTime;
        let volumeDecrement = audio.volume / steps;

        audioFadeInterval = setInterval(() => {
          if (audio.volume - volumeDecrement > 0) {
            audio.volume -= volumeDecrement;
          } else {
            audio.volume = 0;
            audio.pause();
            clearInterval(audioFadeInterval);
            audioFadeInterval = null;
            
            botonesAudio.forEach(btn => {
              btn.classList.remove('playing');
              btn.textContent = '🎵';
            });
          }
        }, stepTime);
      }

      historiaActualKey = null;
      pasoActualIndex = 0;
    } catch (e) {}
  };

  function renderizarPasoPOV() {
    try {
      if (!historiaActualKey || !HISTORIAS_SIMULADOR[historiaActualKey]) return;
      const historia = HISTORIAS_SIMULADOR[historiaActualKey];
      const paso = historia.pasos[pasoActualIndex];

      const tituloEl = document.getElementById('sim-pov-historia-titulo');
      const textoEl = document.getElementById('sim-pov-texto-narrativa');
      const opcionesEl = document.getElementById('sim-pov-opciones');
      const seccionFinal = document.getElementById('sim-seccion-final-extra');

      if (tituloEl) tituloEl.textContent = `${historia.tag}: ${historia.titulo} (Paso ${pasoActualIndex + 1}/10)`;
      if (textoEl) textoEl.textContent = paso.texto;

      if (opcionesEl) {
        opcionesEl.innerHTML = '';
        if (paso.opciones && paso.opciones.length > 0) {
          if (seccionFinal) seccionFinal.classList.add('sim-oculto');
          paso.opciones.forEach(op => {
            const btn = document.createElement('button');
            btn.className = 'sim-btn-primary';
            btn.style.margin = '8px 0';
            btn.style.width = '100%';
            btn.style.textAlign = 'left';
            btn.textContent = op.texto;
            btn.addEventListener('click', () => {
              pasoActualIndex = op.siguiente - 1;
              renderizarPasoPOV();
            });
            opcionesEl.appendChild(btn);
          });
        } else {
          // Llegó al paso 10 (Final)
          if (seccionFinal) {
            seccionFinal.classList.remove('sim-oculto');
            const alertaDesc = document.getElementById('sim-alerta-descuento');
            if (alertaDesc) {
              alertaDesc.textContent = "🎟️ Tienes un 10% de descuento en todo nuestro merch oficial usando el código FRAGMENTO10 en WhatsApp o Instagram.";
            }
            cargarComentariosUser();
          }
        }
      }
    } catch (e) {}
  }

  window.enviarComentarioUser = function(event) {
    try {
      event.preventDefault();
      const input = document.getElementById('sim-input-comentario');
      if (!input) return;
      const texto = input.value.trim();
      if (texto.length < 1 || texto.length > 280) return;

      const keyStorage = `fragmento_comentarios_${historiaActualKey || 'general'}`;
      let lista = [];
      try {
        lista = JSON.parse(localStorage.getItem(keyStorage)) || [];
      } catch (err) {
        lista = [];
      }

      lista.unshift({ texto: texto, fecha: new Date().toLocaleDateString() });
      localStorage.setItem(keyStorage, JSON.stringify(lista));

      input.value = '';
      const charCount = document.getElementById('sim-char-count');
      if (charCount) charCount.textContent = '0';

      cargarComentariosUser();
    } catch (e) {}
  };

  function cargarComentariosUser() {
    try {
      const listaContainer = document.getElementById('sim-lista-comentarios');
      if (!listaContainer) return;
      listaContainer.innerHTML = '';

      const keyStorage = `fragmento_comentarios_${historiaActualKey || 'general'}`;
      let lista = [];
      try {
        lista = JSON.parse(localStorage.getItem(keyStorage)) || [];
      } catch (err) {
        lista = [];
      }

      lista.forEach(item => {
        const div = document.createElement('div');
        div.className = 'sim-comentario-item';

        const p = document.createElement('p');
        p.textContent = item.texto;

        const span = document.createElement('span');
        span.textContent = `Anónimo • ${item.fecha}`;

        div.appendChild(p);
        div.appendChild(span);
        listaContainer.appendChild(div);
      });
    } catch (e) {}
  }

  // Contadores de caracteres
  document.addEventListener('DOMContentLoaded', () => {
    try {
      const inputCom = document.getElementById('sim-input-comentario');
      const countCom = document.getElementById('sim-char-count');
      if (inputCom && countCom) {
        inputCom.addEventListener('input', () => {
          countCom.textContent = inputCom.value.length;
        });
      }

      const inputHist = document.getElementById('sim-texto-historia-user');
      const countHist = document.getElementById('sim-historia-count');
      if (inputHist && countHist) {
        inputHist.addEventListener('input', () => {
          countHist.textContent = inputHist.value.length;
        });
      }
    } catch (e) {}
  });

  window.abrirModalCuentaHistoria = function() {
    try {
      const modal = document.getElementById('sim-modal-cuenta-historia');
      if (modal) modal.classList.remove('sim-oculto');
    } catch (e) {}
  };

  window.cerrarModalCuentaHistoria = function() {
    try {
      const modal = document.getElementById('sim-modal-cuenta-historia');
      if (modal) modal.classList.add('sim-oculto');
      const form = document.getElementById('sim-form-cuenta-historia');
      if (form) form.reset();
      const feedback = document.getElementById('sim-feedback-historia');
      if (feedback) {
        feedback.textContent = '';
        feedback.classList.add('sim-oculto');
      }
      const countHist = document.getElementById('sim-historia-count');
      if (countHist) countHist.textContent = '0';
    } catch (e) {}
  };

  window.enviarHistoriaAnidada = function(event) {
    try {
      event.preventDefault();
      const textarea = document.getElementById('sim-texto-historia-user');
      const temaSelect = document.getElementById('sim-tema-historia');
      const checkAcepto = document.getElementById('sim-check-acepto');
      const feedback = document.getElementById('sim-feedback-historia');

      if (!textarea || !checkAcepto) return;
      const texto = textarea.value.trim();

      if (texto.length < 100 || texto.length > 1500) {
        if (feedback) {
          feedback.textContent = 'La historia debe tener entre 100 y 1500 caracteres.';
          feedback.className = 'form-feedback error';
          feedback.classList.remove('sim-oculto');
        }
        return;
      }

      if (!checkAcepto.checked) return;

      const nuevaHistoria = {
        tema: temaSelect ? temaSelect.value : 'General',
        texto: texto,
        estado: 'pendiente de revisión',
        fecha: new Date().toISOString()
      };

      let guardadas = [];
      try {
        guardadas = JSON.parse(localStorage.getItem('fragmento_historias_usuario')) || [];
      } catch (err) {
        guardadas = [];
      }

      guardadas.unshift(nuevaHistoria);
      localStorage.setItem('fragmento_historias_usuario', JSON.stringify(guardadas));

      if (feedback) {
        feedback.textContent = '¡Gracias! Tu historia fue guardada como pendiente de revisión.';
        feedback.className = 'form-feedback success';
        feedback.classList.remove('sim-oculto');
      }

      setTimeout(() => {
        window.cerrarModalCuentaHistoria();
      }, 3000);
    } catch (e) {}
  };

})();