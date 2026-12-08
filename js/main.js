/**
 * Portafolio Profesional U3 — Lógica principal en JavaScript Vanilla
 * Incluye:
 *  1. Catálogo estructurado de proyectos para el modal técnico (fácil de editar)
 *  2. Menú de navegación responsivo accesible
 *  3. Filtro de proyectos por integrante
 *  4. Modal nativo <dialog> con showModal() y respaldo para light-dismiss
 *  5. Validación accesible del formulario de contacto (blur, input y submit)
 */

'use strict';

/* ==========================================================================
   1. DATOS DE DETALLE TÉCNICO POR PROYECTO
   Puedes actualizar o agregar proyectos editando este objeto.
   ========================================================================== */
const PROJECTS_DATA = {
  autopro: {
    author: 'Yael Isaí Martínez Piñera · Destacado',
    title: 'AutoPro — Sistema de Gestión Automotriz & POS',
    architecture:
      'Arquitectura Cliente-Servidor desacoplada: frontend SPA en React 19 con Vite y Tailwind CSS comunicándose mediante API REST en Node.js/Express hacia una base de datos PostgreSQL 16 normalizada en 3FN con 14 tablas.',
    technologies: ['React 19', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL 16 (3FN)'],
    problems:
      'Descontrol en órdenes de servicio, inventario de refacciones y vinculación cliente-vehículo en talleres mecánicos; además de falta de trazabilidad visual al recibir vehículos.',
    results:
      'Flujo integral en equipo de 3 personas con selección rápida cliente-vehículo, validación estricta de formularios, carga de evidencia fotográfica y persistencia transaccional confiable.',
    github: 'https://github.com/excashh/gestion-automotriz-',
    demo: 'https://autopro-sistema.bauhaus.workers.dev/'
  },
  'etl-ssis': {
    author: 'Yael Isaí Martínez Piñera',
    title: 'Integración de Datos Multidestino (SSIS / ETL)',
    architecture:
      'Pipeline ETL diseñado en SQL Server Integration Services (SSIS) con origen relacional, transformación mediante Conditional Split, mapeo de columnas y carga paralela hacia tres destinos heterogéneos.',
    technologies: ['SSIS', 'SQL Server', 'MySQL', 'Excel', 'SQL'],
    problems:
      'Inconsistencias de tipos de datos, registros duplicados y errores de mapeo al distribuir información operativa hacia múltiples formatos y motores.',
    results:
      'Sincronización automatizada con validación de consistencia de registros en SQL Server, MySQL y hojas de cálculo Excel.',
    github: 'https://github.com/excashh',
    demo: '#contacto'
  },
  'servidores-yael': {
    author: 'Yael Isaí Martínez Piñera',
    title: 'Administración de Servidores, Redes Virtuales y Despliegue',
    architecture:
      'Entorno virtualizado en VirtualBox con Windows Server (Active Directory y GPO), servidor Linux Ubuntu Server administrado vía SSH y despliegue de aplicación web en hosting externo.',
    technologies: ['Windows Server', 'Active Directory', 'GPO', 'Ubuntu Server', 'VirtualBox', 'SSH'],
    problems:
      'Falta de control centralizado de usuarios, permisos y acceso remoto seguro en entornos académicos de prueba y despliegue.',
    results:
      'Gestión centralizada de identidades mediante GPO, conectividad por redes virtuales aisladas y publicación funcional de la aplicación web.',
    github: 'https://github.com/excashh',
    demo: '#contacto'
  },
  'agenda-maui': {
    author: 'Juan Pablo Montalvo García',
    title: 'Sistema de Agenda Multiplataforma',
    architecture:
      'Aplicación cliente multiplataforma construida en .NET MAUI (C#) conectada a un backend en Python encargado de la lógica de negocio y persistencia en MySQL.',
    technologies: ['.NET MAUI', 'C#', 'Python', 'MySQL'],
    problems:
      'Necesidad de centralizar registros de citas y contactos con un entorno de migración reproducible entre equipos de desarrollo.',
    results:
      'Flujo operativo completo de registro, consulta y actualización de datos acompañado de documentación técnica de configuración y migración.',
    github: 'https://github.com/montabyte-boop',
    demo: '#contacto'
  },
  'api-postman': {
    author: 'Juan Pablo Montalvo García',
    title: 'Gestión de Repositorios y Pruebas de API',
    architecture:
      'Flujo de trabajo colaborativo basado en Git sobre túneles SSH en GitHub integrado con colecciones de pruebas automatizadas en Postman.',
    technologies: ['Git', 'GitHub (SSH)', 'Postman', 'REST API'],
    problems:
      'Errores de autenticación en repositorios remotos y falta de verificación sistemática de endpoints antes de integrar código en equipo.',
    results:
      'Control de versiones ordenado mediante llaves SSH y validación estructurada de peticiones y respuestas HTTP en proyectos colaborativos.',
    github: 'https://github.com/montabyte-boop',
    demo: '#contacto'
  },
  'redes-cisco': {
    author: 'Juan Pablo Montalvo García',
    title: 'Topologías IPv4/IPv6 y Diagnóstico Cisco',
    architecture:
      'Topología jerárquica de red simulada en Cisco Packet Tracer con routers, switches, direccionamiento dual-stack IPv4/IPv6 y tablas de enrutamiento.',
    technologies: ['Cisco Packet Tracer', 'IPv4', 'IPv6', 'Routers & Switches'],
    problems:
      'Pérdida de conectividad entre subredes y errores de asignación de máscaras y gateways en redes locales simuladas.',
    results:
      'Conectividad extremo a extremo verificada y resolución de incidencias aplicando metodología de diagnóstico Cisco Networking Academy.',
    github: 'https://github.com/montabyte-boop',
    demo: '#contacto'
  },
  'site-monitor': {
    author: 'Juan Emmanuel Rosales Fernández · Destacado',
    title: 'SITE MONITOR — Sistema IoT de Monitoreo Ambiental',
    architecture:
      'Nodo IoT basado en microcontrolador ESP32-S3 y sensor BME280 con almacenamiento local en microSD, servidor web embebido para visualización local y notificaciones push vía API de Telegram.',
    technologies: ['ESP32-S3', 'C++', 'BME280', 'Wi-Fi', 'microSD', 'Telegram Bot API'],
    problems:
      'Ausencia de monitoreo continuo de temperatura, humedad y presión con respaldo local ante caídas de red.',
    results:
      'Prototipo físico ensamblado y funcional capaz de registrar históricos en microSD, mostrar métricas en panel web local y enviar alertas en tiempo real a Telegram.',
    github: 'https://github.com/emmanuel-rosales',
    demo: '#contacto'
  },
  kiwpos: {
    author: 'Juan Emmanuel Rosales Fernández',
    title: 'KiwPOS — Punto de Venta Móvil',
    architecture:
      'Aplicación móvil en Flutter/Dart con persistencia offline-first en SQLite, sincronización en la nube mediante Firebase Cloud Firestore e impresión Bluetooth de tickets térmicos.',
    technologies: ['Flutter', 'Dart', 'SQLite', 'Firebase Cloud Firestore'],
    problems:
      'Operación lenta de cobro y falta de control de accesos y tickets en punto de venta móvil.',
    results:
      'En uso real generando entre 30 y 50 tickets por cada 100 clientes del negocio con registro ágil de productos y ventas.',
    github: 'https://github.com/emmanuel-rosales',
    demo: '#contacto'
  },
  'hydrohero-iot': {
    author: 'Juan Emmanuel Rosales Fernández',
    title: 'HydroHero — Videojuego Educativo IoT',
    architecture:
      'Motor de juego 2D en Python con Pygame enlazado por comunicación serial/inalámbrica a un módulo ESP32 como interfaz física.',
    technologies: ['Python', 'Pygame', 'ESP32'],
    problems:
      'Baja motivación en materiales tradicionales de concientización sobre el cuidado del agua.',
    results:
      'Videojuego de plataformas funcional reconocido con el 3.er lugar en concurso universitario (evaluación nov. 2025, premiación may. 2026).',
    github: 'https://github.com/emmanuel-rosales',
    demo: '#contacto'
  },
  'legends-of-pop': {
    author: 'Ángel Uriel Valadez Zúñiga · Destacado',
    title: 'Legends of Pop — Sitio Web Interactivo con Visor 3D',
    architecture:
      'Sitio web estático multipágina (índice + 20 páginas de artistas) con animaciones secuenciales en Anime.js, visor 3D WebGL mediante Google Model Viewer (.glb) y despliegue edge en Cloudflare Workers.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Anime.js', 'Google Model Viewer', 'Cloudflare Workers'],
    problems:
      'Presentar 20 modelos 3D interactivos, biografías y discografías manteniendo tiempos rápidos de carga y navegación accesible por teclado en modales.',
    results:
      'Despliegue público estable en Cloudflare Workers en equipo de 4 integrantes con experiencia fluida y modales accesibles.',
    github: 'https://github.com/angelvaladez',
    demo: 'https://legendsofpop.informatic.workers.dev'
  },
  'baps-ia': {
    author: 'Ángel Uriel Valadez Zúñiga',
    title: 'BAPS — Videojuego Educativo Autónomo con Cámara IA',
    architecture:
      'Sistema embebido autónomo sobre Raspberry Pi OS con pantalla LCD táctil de 7", cámara IA y algoritmo en Python para detección en tiempo real de gestos de mano y dedos.',
    technologies: ['Python', 'Visión por Computadora', 'Raspberry Pi OS', 'Cámara IA', 'LCD 7"'],
    problems:
      'Falsos negativos de detección ante baja iluminación o movimientos rápidos al operar el juego sin teclado ni mouse.',
    results:
      'Calibración iterativa de distancia e iluminación que permitió controlar acciones del juego (saltar, agacharse y mover cursor) durante la estancia Verano Delfín 2026.',
    github: 'https://github.com/angelvaladez',
    demo: '#contacto'
  },
  'hydrohero-ui': {
    author: 'Ángel Uriel Valadez Zúñiga',
    title: 'HydroHero — Interfaz y Control en TrackTalent JAPAMI',
    architecture:
      'Interfaz de menús interactivos (Jugar, Tutorial, Salir) en Python (Spyder) acoplada a un módulo de control por movimiento de mano.',
    technologies: ['Python (Spyder)', 'Control Gestual', 'Pruebas Funcionales'],
    problems:
      'Garantizar navegación intuitiva y respuesta estable durante demostraciones en vivo ante evaluadores externos.',
    results:
      'Prototipo validado y presentado ante representantes de JAPAMI en TrackTalent 2025, obteniendo el 3.er lugar.',
    github: 'https://github.com/angelvaladez',
    demo: '#contacto'
  },
  peoplelink: {
    author: 'Luis Fernando Santos Guerrero · Destacado',
    title: 'PeopleLink — Gestor Web de Empleados y Nóminas',
    architecture:
      'Arquitectura MVC monolítica en PHP conectada a MySQL, con panel administrativo responsivo basado en AdminLTE, HTML5, CSS3 y JavaScript.',
    technologies: ['PHP', 'MySQL', 'AdminLTE', 'JavaScript', 'HTML5', 'CSS3'],
    problems:
      'Control disperso de expedientes de personal, permisos laborales y cálculo manual de nóminas quincenales.',
    results:
      'Centralización administrativa con inicio de sesión seguro, catálogo de empleados y consulta ágil de periodos de nómina.',
    github: 'https://github.com/luis-santos-guerrero',
    demo: '#contacto'
  },
  'windows-ad': {
    author: 'Luis Fernando Santos Guerrero',
    title: 'Infraestructura Windows Server & Active Directory',
    architecture:
      'Red empresarial virtualizada en VirtualBox compuesta por controlador de dominio principal y servidor de respaldo en Windows Server 2022 con AD DS, DNS, GPO y Entidad Certificadora (CA).',
    technologies: ['Windows Server 2022', 'AD DS', 'DNS', 'GPO', 'CA / HTTPS', 'VirtualBox'],
    problems:
      'Necesidad de simular alta disponibilidad de autenticación, políticas de seguridad unificadas y cifrado HTTPS interno.',
    results:
      'Replicación funcional de usuarios entre controladores de dominio, aplicación de GPOs y emisión de certificados locales HTTPS.',
    github: 'https://github.com/luis-santos-guerrero',
    demo: '#contacto'
  },
  'ra-autocad': {
    author: 'Luis Fernando Santos Guerrero',
    title: 'Visualizador 3D de Maquinaria Industrial en RA',
    architecture:
      'Modelado mecánico paramétrico en AutoCAD 3D exportado a un entorno de Realidad Aumentada ejecutado mediante cámara de dispositivo móvil.',
    technologies: ['AutoCAD 3D', 'Realidad Aumentada', 'Modelado Mecánico'],
    problems:
      'Fallas de reconocimiento visual de marcadores durante la proyección de piezas industriales en movimiento.',
    results:
      'Resolución mediante pruebas iterativas en equipo de 5 integrantes, logrando el 1.º Lugar en la 1.ª Edición de la Feria de Mecatrónica (CECyTE Irapuato).',
    github: 'https://github.com/luis-santos-guerrero',
    demo: '#contacto'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initExecutiveInteractions();
  initMobileNav();
  initProjectFilters();
  initProjectModal();
  initContactForm();
});

/* ==========================================================================
   1B. MICROINTERACCIONES EJECUTIVAS (SPOTLIGHT + TILT 3D SUTIL)
   Inspirado en brittanychiang.com y bruno-simon.com, respetando reduced-motion.
   ========================================================================== */
function initExecutiveInteractions() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  if (prefersReduced || !finePointer) return;

  // Spotlight radial siguiendo el puntero
  window.addEventListener(
    'pointermove',
    (e) => {
      document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
    },
    { passive: true }
  );

  // Inclinación 3D sutil en tarjetas de proyecto
  const cards = document.querySelectorAll('.project-card');
  cards.forEach((card) => {
    card.addEventListener('pointermove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--rx', `${(-y * 4).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(x * 4).toFixed(2)}deg`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  });
}

/* ==========================================================================
   2. NAVEGACIÓN MÓVIL ACCESIBLE
   ========================================================================== */
function initMobileNav() {
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  if (!navToggle || !primaryNav) return;

  const setMenuState = (open) => {
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    primaryNav.classList.toggle('is-open', open);
  };

  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.getAttribute('aria-expanded') === 'true';
    setMenuState(!isOpen);
  });

  // Cerrar menú al seleccionar un enlace o presionar Escape
  primaryNav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMenuState(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && primaryNav.classList.contains('is-open')) {
      setMenuState(false);
      navToggle.focus();
    }
  });
}

/* ==========================================================================
   3. FILTRO DE PROYECTOS POR INTEGRANTE
   ========================================================================== */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  const jumpButtons = document.querySelectorAll('[data-filter-jump]');
  const filterStatus = document.getElementById('filter-status');

  if (!filterButtons.length || !projectCards.length) return;

  const applyFilter = (memberKey) => {
    let visibleCount = 0;

    filterButtons.forEach((btn) => {
      const isMatch = btn.dataset.filter === memberKey;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    projectCards.forEach((card) => {
      const shouldShow = memberKey === 'all' || card.dataset.member === memberKey;
      card.classList.toggle('is-hidden', !shouldShow);
      if (shouldShow) visibleCount += 1;
    });

    if (filterStatus) {
      filterStatus.textContent = `Mostrando ${visibleCount} proyectos.`;
    }
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter));
  });

  // Botones "Ver 3 proyectos" desde cada tarjeta de integrante
  jumpButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetMember = btn.dataset.filterJump;
      applyFilter(targetMember);
      const projectsSection = document.getElementById('proyectos');
      if (projectsSection) {
        projectsSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ==========================================================================
   4. MODAL NATIVO <dialog> PARA DETALLE TÉCNICO DE PROYECTO
   ========================================================================== */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  const openButtons = document.querySelectorAll('[data-open-project]');

  if (!modal || !openButtons.length) return;

  const elAuthor = document.getElementById('modal-author');
  const elTitle = document.getElementById('modal-title');
  const elArch = document.getElementById('modal-architecture');
  const elTech = document.getElementById('modal-tech');
  const elProblems = document.getElementById('modal-problems');
  const elResults = document.getElementById('modal-results');
  const elGithub = document.getElementById('modal-github');
  const elDemo = document.getElementById('modal-demo');

  const openProjectModal = (projectId) => {
    const data = PROJECTS_DATA[projectId];
    if (!data) return;

    elAuthor.textContent = data.author;
    elTitle.textContent = data.title;
    elArch.textContent = data.architecture;
    elProblems.textContent = data.problems;
    elResults.textContent = data.results;

    // Renderizado seguro sin innerHTML de strings externos
    elTech.replaceChildren(
      ...data.technologies.map((tech) => {
        const li = document.createElement('li');
        li.textContent = tech;
        return li;
      })
    );

    elGithub.href = data.github;
    elDemo.href = data.demo;
    if (data.demo.startsWith('#')) {
      elDemo.removeAttribute('target');
      elDemo.removeAttribute('rel');
    } else {
      elDemo.setAttribute('target', '_blank');
      elDemo.setAttribute('rel', 'noopener noreferrer');
    }

    modal.showModal();
  };

  openButtons.forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.openProject));
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.close());
  }

  // Reiniciar returnValue al cerrar para evitar valores obsoletos
  modal.addEventListener('close', () => {
    modal.returnValue = '';
  });

  // Cerrar modal si se hace clic en el enlace interno #contacto
  elDemo.addEventListener('click', () => {
    if (elDemo.getAttribute('href')?.startsWith('#')) {
      modal.close();
    }
  });

  // Respaldo progresivo para light-dismiss cuando el navegador no soporta closedby="any"
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const rect = modal.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    modal.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    modal.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) {
        modal.close();
      }
      pressedOutside = false;
    });
  }
}

/* ==========================================================================
   5. VALIDACIÓN ACCESIBLE DEL FORMULARIO DE CONTACTO
   Patrón: validar en blur (si fue editado) y en submit; limpiar en input.
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const emailInput = document.getElementById('contact-email');
  const messageInput = document.getElementById('contact-message');
  const formStatus = document.getElementById('form-status');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const validators = {
    name: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Por favor ingresa tu nombre completo.';
      if (trimmed.length < 3) return 'El nombre debe tener al menos 3 caracteres.';
      return '';
    },
    email: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Por favor ingresa un correo electrónico.';
      if (!emailRegex.test(trimmed)) return 'Ingresa un correo válido (ejemplo: nombre@empresa.com).';
      return '';
    },
    message: (value) => {
      const trimmed = value.trim();
      if (!trimmed) return 'Por favor escribe un mensaje o propuesta.';
      if (trimmed.length < 10) return 'El mensaje debe contener al menos 10 caracteres.';
      return '';
    }
  };

  const fields = [
    { input: nameInput, errorEl: document.getElementById('name-error'), validate: validators.name },
    { input: emailInput, errorEl: document.getElementById('email-error'), validate: validators.email },
    { input: messageInput, errorEl: document.getElementById('message-error'), validate: validators.message }
  ];

  const setFieldError = (field, errorMessage) => {
    field.errorEl.textContent = errorMessage;
    if (errorMessage) {
      field.input.setAttribute('aria-invalid', 'true');
    } else {
      field.input.removeAttribute('aria-invalid');
    }
  };

  fields.forEach((field) => {
    let touched = false;

    field.input.addEventListener('input', () => {
      touched = true;
      // Limpiar error en tiempo real apenas el usuario corrija el campo
      if (field.input.getAttribute('aria-invalid') === 'true') {
        const msg = field.validate(field.input.value);
        if (!msg) setFieldError(field, '');
      }
    });

    field.input.addEventListener('blur', () => {
      if (!touched && !field.input.value.trim()) return;
      setFieldError(field, field.validate(field.input.value));
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    formStatus.textContent = '';
    formStatus.className = 'form-status';

    let firstInvalid = null;

    fields.forEach((field) => {
      const errorMsg = field.validate(field.input.value);
      setFieldError(field, errorMsg);
      if (errorMsg && !firstInvalid) {
        firstInvalid = field.input;
      }
    });

    if (firstInvalid) {
      formStatus.textContent = 'Revisa los campos marcados antes de enviar.';
      formStatus.classList.add('is-error');
      firstInvalid.focus();
      return;
    }

    // Simulación de envío exitoso para entorno estático (GitHub Pages / Netlify / Vercel)
    const senderName = nameInput.value.trim();
    formStatus.textContent = `¡Gracias, ${senderName}! Tu mensaje ha sido validado y está listo para enviarse al equipo del ITESI.`;
    formStatus.classList.add('is-success');
    form.reset();
    fields.forEach((field) => setFieldError(field, ''));
  });
}
