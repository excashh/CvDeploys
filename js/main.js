/**
 * Portafolio Profesional U3 — Lógica principal en JavaScript Vanilla
 * Incluye:
 *  1. Datos verificados por integrante (habilidades, formación y canales propios)
 *  2. Catálogo de 18 proyectos con contribución individual y enlaces reales
 *  3. Enrutamiento por hash (#integrante=<id>) para vista individual compartible
 *  4. Filtro de proyectos y modal nativo <dialog>
 *  5. Formulario de contacto honesto mediante mailto:
 */

'use strict';

/* ==========================================================================
   1. DATOS VERIFICADOS POR INTEGRANTE
   ========================================================================== */
const MEMBERS_DATA = {
  yael: {
    id: 'yael',
    name: 'Yael Isaí Martínez Piñera',
    shortName: 'Yael Martínez',
    role: 'Desarrollo Web, Bases de Datos & ETL',
    degree: 'Ing. en Sistemas Computacionales · 7.º Semestre · ITESI (Ago 2023 – Dic 2027 est.)',
    bio: 'Estudiante enfocado en desarrollo web Cliente-Servidor y sistemas de gestión. Experiencia práctica en SQL Server, MySQL y PostgreSQL (3FN), integración ETL con SSIS y administración de servidores Windows Server y Ubuntu. Dominio de inglés TOEIC Bridge 99/100.',
    avatar: 'assets/img/avatar-yael.svg',
    cv: 'assets/cv/cv-yael-martinez.pdf',
    channels: [
      { label: 'yaelmrtz001@outlook.com', href: 'mailto:yaelmrtz001@outlook.com', external: false },
      { label: 'GitHub (@excashh)', href: 'https://github.com/excashh', external: true }
    ],
    skills: [
      { category: 'Lenguajes y Web', items: ['JavaScript', 'PHP', 'HTML5', 'CSS3', 'React (en consolidación)', 'Node.js / Express'] },
      { category: 'Bases de Datos e Integración', items: ['SQL', 'PostgreSQL (3FN)', 'SQL Server', 'MySQL', 'SSIS / Flujos ETL'] },
      { category: 'Sistemas y Herramientas', items: ['Windows Server', 'Active Directory / GPO', 'Ubuntu Server', 'VirtualBox', 'SSH', 'Git & GitHub'] }
    ],
    timeline: [
      {
        date: 'Ago 2023 – Dic 2027 (est.)',
        tag: 'Educación Superior',
        title: 'Instituto Tecnológico Superior de Irapuato (ITESI)',
        desc: 'Ingeniería en Sistemas Computacionales (7.º semestre). Materias clave: Desarrollo Web, Bases de Datos, Sistemas Operativos, Estructuras de Datos y Pruebas de Calidad.'
      },
      {
        date: 'May – Nov 2026',
        tag: 'Certificación y Liderazgo',
        title: 'TOEIC Bridge 99/100 & Backup and Data Recovery',
        desc: 'Inglés certificado (Listening 49, Reading 50, TecNM Campus Irapuato). Coordinación y exposición técnica en inglés en equipo de 6 personas (nov. 2026).'
      },
      {
        date: 'Ago 2025 – Jun 2026',
        tag: 'Servicio Social',
        title: 'Programa Estatal «Yo Puedo, GTO Puede»',
        desc: 'Apoyo en actividades operativas y comunitarias del programa estatal de desarrollo humano y social durante 5.º y 6.º semestre.'
      },
      {
        date: '2019 – 2022',
        tag: 'Educación Media Superior',
        title: 'CBTis No. 65 — Técnico en Programación',
        desc: 'Formación técnica en programación en Irapuato, Gto. Titular de básquetbol (campeón estatal Interprepas, León 2019–2020).'
      }
    ]
  },

  'juan-pablo': {
    id: 'juan-pablo',
    name: 'Juan Pablo Montalvo García',
    shortName: 'Juan Pablo Montalvo',
    role: 'Redes, Infraestructura & Soporte TI',
    degree: 'Ing. en Informática · 7.º Semestre · ITESI',
    bio: 'Estudiante de 7.º semestre con formación técnica previa en Soporte y Mantenimiento de Equipo de Cómputo y certificación de Cisco Networking Academy en direccionamiento de red y diagnóstico básico. Busca prácticas o residencias en redes, infraestructura o soporte técnico.',
    avatar: 'assets/img/avatar-juan-pablo.svg',
    cv: 'assets/cv/cv-juan-pablo-montalvo.pdf',
    channels: [
      { label: 'GitHub (@montabyte-boop)', href: 'https://github.com/montabyte-boop', external: true }
    ],
    skills: [
      { category: 'Redes y Soporte TI', items: ['Direccionamiento IPv4 / IPv6', 'Routers y Switches', 'Cisco Packet Tracer', 'Mantenimiento de PCs'] },
      { category: 'Programación y Datos', items: ['C#', '.NET MAUI', 'Python', 'MySQL', 'Desarrollo Web'] },
      { category: 'Herramientas', items: ['Git & GitHub (SSH)', 'Postman', 'Microsoft Office', 'Google Workspace'] }
    ],
    timeline: [
      {
        date: 'En curso (7.º semestre)',
        tag: 'Educación Superior',
        title: 'Instituto Tecnológico Superior de Irapuato (ITESI)',
        desc: 'Ingeniería en Informática (7.º semestre en curso). Prestador de Servicio Social en el Área de Tutorías del ITESI.'
      },
      {
        date: 'Certificación',
        tag: 'Cisco Networking Academy / ITESI',
        title: 'Network Addressing and Basic Troubleshooting',
        desc: 'Certificación en direccionamiento de red IPv4/IPv6 y solución de problemas básicos de conectividad.'
      },
      {
        date: 'Experiencia operativa',
        tag: 'Liderazgo',
        title: 'Coordinador de Grupo — Jornada Electoral (INE)',
        desc: 'Organización y coordinación operativa de un equipo de ~6 personas durante jornada electoral, asegurando orden en conteo y registro.'
      },
      {
        date: 'Concluida',
        tag: 'Educación Técnica',
        title: 'CECyTE — Técnico en Soporte y Mantenimiento de Equipo de Cómputo',
        desc: 'Formación técnica concluida en soporte de hardware, mantenimiento preventivo y correctivo en Irapuato, Gto.'
      }
    ]
  },

  emmanuel: {
    id: 'emmanuel',
    name: 'Juan Emmanuel Rosales Fernández',
    shortName: 'Juan Emmanuel Rosales',
    role: 'Electrónica, Automatización & IoT',
    degree: 'Ing. en Informática · 7.º Semestre · ITESI (Ago 2023 – Dic 2027 est.)',
    bio: 'Estudiante orientado a electrónica, automatización e Internet de las Cosas (IoT). Experiencia desarrollando prototipos con ESP32/ESP32-S3, sistemas de monitoreo ambiental, aplicaciones móviles en Flutter y videojuegos educativos (3.er lugar universitario).',
    avatar: 'assets/img/avatar-emmanuel.svg',
    cv: 'assets/cv/cv-juan-emmanuel-rosales.pdf',
    channels: [
      { label: 'brocoly7w7@gmail.com', href: 'mailto:brocoly7w7@gmail.com', external: false }
    ],
    skills: [
      { category: 'Programación', items: ['C# (principal)', 'Python (intermedio)', 'C++ (intermedio)', 'Dart / Flutter'] },
      { category: 'Electrónica e IoT', items: ['ESP32 / ESP32-S3', 'Arduino', 'Sensores BME280', 'Electrónica Digital', 'Integración de Circuitos'] },
      { category: 'Datos y Herramientas', items: ['SQLite', 'MySQL', 'Firebase Firestore', 'Git / GitHub', 'Android Studio', 'SolidWorks', 'Linux'] }
    ],
    timeline: [
      {
        date: 'Ago 2023 – Dic 2027 (est.)',
        tag: 'Educación Superior',
        title: 'Instituto Tecnológico Superior de Irapuato (ITESI)',
        desc: 'Ingeniería en Informática (7.º semestre). Inglés B1+ autoevaluado.'
      },
      {
        date: '2025 – 2026',
        tag: 'Concurso Universitario',
        title: '3.er Lugar Universitario — Videojuego Educativo HydroHero',
        desc: 'Evaluación en nov. 2025 y premiación en may. 2026 por el videojuego educativo de plataformas sobre cuidado del agua.'
      },
      {
        date: '2025 – 2026',
        tag: 'Servicio Social',
        title: 'Proyectos de Electrónica y Apoyo Académico — ITESI',
        desc: 'Desarrollo de HydroHero y SITE MONITOR bajo supervisión docente, además de conferencias y apoyo técnico a estudiantes.'
      }
    ]
  },

  angel: {
    id: 'angel',
    name: 'Ángel Uriel Valadez Zúñiga',
    shortName: 'Ángel Uriel Valadez',
    role: 'Desarrollo Web, Visión IA & Cloud',
    degree: 'Ing. en Informática · 7.º Semestre · ITESI (Ago 2023 – Dic 2027 est.)',
    bio: 'Estudiante enfocado en desarrollo web, bases de datos y Python. Participó en un sitio web interactivo con modelos 3D (Legends of Pop), un prototipo autónomo con cámara IA en Raspberry Pi (Verano Delfín) y el videojuego HydroHero (3.er lugar TrackTalent JAPAMI).',
    avatar: 'assets/img/avatar-angel.svg',
    cv: 'assets/cv/cv-angel-uriel-valadez.pdf',
    channels: [
      { label: 'angelvaladez2307@gmail.com', href: 'mailto:angelvaladez2307@gmail.com', external: false },
      { label: 'LinkedIn (/in/valadezangel)', href: 'https://linkedin.com/in/valadezangel', external: true }
    ],
    skills: [
      { category: 'Desarrollo Web y Programación', items: ['Python (básico-intermedio)', 'HTML5', 'CSS3', 'JavaScript', 'Anime.js', 'Google Model Viewer'] },
      { category: 'Bases de Datos y Nube', items: ['Bases de Datos Relacionales', 'Google Cloud Computing Foundations', 'Cloudflare Workers'] },
      { category: 'Sistemas, Redes y Hardware', items: ['Raspberry Pi / Pi OS', 'Cámara con IA', 'Direccionamiento IP (Cisco)', 'Spyder', 'XAMPP'] }
    ],
    timeline: [
      {
        date: 'Ago 2023 – Dic 2027 (est.)',
        tag: 'Educación Superior',
        title: 'Instituto Tecnológico Superior de Irapuato (ITESI)',
        desc: 'Ingeniería en Informática (7.º semestre). Acreditación de servicio social mediante TrackTalent (JAPAMI, 2025) y estancia Verano Delfín (2026).'
      },
      {
        date: 'Marzo 2026',
        tag: 'Certificación Verificada (Credly)',
        title: 'Network Addressing and Basic Troubleshooting — Cisco',
        desc: 'Certificación emitida por Cisco Networking Academy.'
      },
      {
        date: 'Verano 2026 & 2025',
        tag: 'Estancia y Certamen',
        title: 'Verano Delfín 2026 (BAPS) & 3.er Lugar TrackTalent JAPAMI',
        desc: 'Implementador de IA en Raspberry Pi durante Verano Delfín y diseñador de interfaz en HydroHero ante JAPAMI.'
      },
      {
        date: 'Noviembre 2024',
        tag: 'Certificación Verificada (Credly)',
        title: 'Google Cloud Computing Foundations Certificate',
        desc: 'Fundamentos de cómputo en la nube verificados por Google Cloud.'
      }
    ]
  },

  'luis-fernando': {
    id: 'luis-fernando',
    name: 'Luis Fernando Santos Guerrero',
    shortName: 'Luis Fernando Santos',
    role: 'Servidores, Redes & Backend PHP',
    degree: 'Ing. en Informática · 7.º Semestre · ITESI (Graduación esp. Ago 2027)',
    bio: 'Estudiante de Ingeniería en Informática con formación previa como Técnico en Mecatrónica. Especializado en redes de datos, administración de Windows Server (Active Directory, DNS, GPO, CA/HTTPS), MySQL/SQL Server y desarrollo web en PHP y Python.',
    avatar: 'assets/img/avatar-luis-fernando.svg',
    cv: 'assets/cv/cv-luis-fernando-santos.pdf',
    channels: [
      { label: 'santosguerrerol58@gmail.com', href: 'mailto:santosguerrerol58@gmail.com', external: false }
    ],
    skills: [
      { category: 'Redes y Servidores', items: ['Windows Server 2022', 'Active Directory (AD DS)', 'DNS, GPO, CA/HTTPS', 'Cisco Packet Tracer', 'Ubuntu Server', 'VirtualBox'] },
      { category: 'Programación y Web', items: ['PHP', 'Python', 'C#', 'JavaScript', 'HTML5 / CSS3', 'Visual Basic', 'AdminLTE'] },
      { category: 'Bases de Datos y CAD', items: ['MySQL', 'SQL Server', 'MariaDB', 'SSIS (ETL)', 'AutoCAD 3D', 'Visual Studio / VS Code'] }
    ],
    timeline: [
      {
        date: 'En curso (Egreso esp. Ago 2027)',
        tag: 'Educación Superior',
        title: 'Instituto Tecnológico Superior de Irapuato (ITESI)',
        desc: 'Ingeniería en Informática (7.º semestre). Áreas relevantes: redes, administración de servidores, bases de datos y aplicaciones web.'
      },
      {
        date: 'Certificaciones',
        tag: 'Google / Coursera',
        title: 'Technical Support Fundamentals, Google AI Essentials & Digital Marketing',
        desc: 'Cursos completados en soporte técnico, fundamentos de inteligencia artificial y marketing digital / e-commerce.'
      },
      {
        date: 'Junio 2022',
        tag: 'Educación Técnica & Premio',
        title: 'CECyTE Guanajuato — Técnico en Mecatrónica (1.º Lugar Feria de Mecatrónica)',
        desc: 'Coordinador técnico de equipo de 5 integrantes y ganador del 1.º Lugar en la 1.ª Edición de la Feria de Mecatrónica con visualizador 3D en RA.'
      }
    ]
  }
};

/* ==========================================================================
   2. CATÁLOGO DE 18 PROYECTOS (CON CONTRIBUCIÓN Y ENLACES VERIFICADOS)
   ========================================================================== */
const PROJECTS_DATA = [
  {
    id: 'autopro',
    member: 'yael',
    author: 'Yael Isaí Martínez Piñera',
    featured: true,
    image: 'assets/img/project-autopro.svg',
    alt: 'Sistema web AutoPro de gestión automotriz y punto de venta',
    title: 'AutoPro — Sistema de Gestión Automotriz & POS',
    summary: 'Aplicación web Cliente-Servidor con API REST y base de datos de 14 tablas en 3FN para gestión de taller, refacciones y órdenes de servicio.',
    contribution: 'Participó en equipo de 3 personas realizando análisis funcional y mejoras de UX: selección cliente-vehículo, validación de formularios y manejo de evidencia fotográfica.',
    architecture: 'Frontend SPA en React 19 + Vite + Tailwind CSS conectado vía API REST en Node.js/Express a PostgreSQL 16 (14 tablas normalizadas en 3FN).',
    technologies: ['React 19', 'Vite', 'Tailwind CSS', 'Node.js', 'Express', 'PostgreSQL 16'],
    problems: 'Descontrol en órdenes de servicio, inventario de refacciones y falta de trazabilidad fotográfica al recibir vehículos.',
    results: 'Flujo integral Cliente-Servidor con validación estricta de formularios y persistencia transaccional.',
    repoUrl: 'https://github.com/excashh/gestion-automotriz-',
    demoUrl: 'https://autopro-sistema.bauhaus.workers.dev/'
  },
  {
    id: 'bauhaus',
    member: 'yael',
    author: 'Yael Isaí Martínez Piñera',
    featured: true,
    image: 'assets/img/project-bauhaus.svg',
    alt: 'Experiencia web editorial BAUHAUS con composición geométrica en CSS puro',
    title: 'BAUHAUS — Forma, función, futuro',
    summary: 'Diseño Editorial Interactivo / Frontend Vanilla. Experiencia web editorial e interactiva inspirada en la escuela Bauhaus (Weimar, 1919–1933), diseñada sin frameworks para priorizar rendimiento, retículas geométricas en CSS puro y coreografías de scroll.',
    contribution: 'Diseño e implementación integral sin frameworks con HTML5 semántico, CSS3 (Custom Properties y arte geométrico puro) y JavaScript Vanilla, cuidando la accesibilidad (skip-link, atributos ARIA, navegación por teclado) y el despliegue de activos estáticos en Cloudflare Workers.',
    architecture: 'Frontend Vanilla desplegado en Cloudflare Workers (activos estáticos). Integra composición geométrica 100% CSS en el hero, coreografías de scroll con IntersectionObserver API y Anime.js (3.2.2), carga de imágenes con fallback local y resolución dinámica vía Wikipedia API. Sistema visual con paleta primaria Bauhaus (#e53b26, #ffd51e, #1555d1, #111, #f5f1e8) y tipografías Archivo (variable) y Space Grotesk.',
    technologies: ['HTML5 Semántico', 'CSS3 (Custom Properties)', 'JavaScript Vanilla', 'Anime.js 3.2.2', 'IntersectionObserver API', 'Wikipedia API', 'Cloudflare Workers'],
    problems: 'Lograr una narrativa editorial interactiva con retículas geométricas, animaciones sincronizadas al scroll y resolución dinámica de imágenes sin depender de frameworks ni imágenes pesadas en el hero.',
    results: 'Experiencia desplegada en Cloudflare Workers con carrusel de figuras clave (03 PERSONAS), galería filtrable por autor (Gropius, Kandinsky, Klee, Moholy-Nagy, Breuer) con modal visor de obras (04 OBRAS) y línea de tiempo vertical sincronizada con el scroll (05 TIEMPO).',
    repoUrl: null,
    demoUrl: 'https://pagina-movartistico.bauhaus.workers.dev/'
  },
  {
    id: 'wrc-velocity',
    member: 'yael',
    author: 'Yael Isaí Martínez Piñera',
    featured: true,
    image: 'assets/img/project-wrc-velocity.svg',
    alt: 'Aplicación web interactiva WRC Velocity 2026 con visor 3D y visualización de datos',
    title: 'WRC Velocity — World Rally Championship 2026',
    summary: 'Aplicación Web Interactiva (SPA) / Visualización 3D y Datos sobre la temporada 2026 del World Rally Championship, que combina diseño deportivo de alto contraste, navegación multipágina, visualización de datos y modelos 3D interactivos en tiempo real.',
    contribution: 'Desarrollo completo de la SPA en React (Vite / ES Modules), diseño visual de alto contraste con Tailwind CSS y Framer Motion, integración de visor 3D en Three.js, visualizaciones en D3.js y despliegue en Cloudflare Pages.',
    architecture: 'SPA en React (Vite / ES Modules) desplegada en Cloudflare Pages con enrutamiento Wouter en 4 vistas (/, /equipos/:slug, /pilotos/:slug, /posiciones). Visor 3D en Three.js (WebGLRenderer, PerspectiveCamera, OrbitControls), gráficos con D3.js, microinteracciones con Framer Motion (MotionConfig), iconos Lucide React y notificaciones Sonner. Sistema visual de alto contraste (#f5f5f2, #171b24, #ef3340, #f1b51c, #1769e0) con tipografías Barlow Condensed y DM Sans y design tokens semánticos en Tailwind CSS.',
    technologies: ['React (Vite / ES Modules)', 'Wouter', 'Tailwind CSS', 'Three.js', 'D3.js', 'Framer Motion', 'Lucide React', 'Sonner', 'Cloudflare Pages'],
    problems: 'Integrar en una sola SPA multipágina la inspección 3D en tiempo real de modelos de casco, visualización de datos del campeonato y calendario interactivo con transiciones fluidas y tokens de diseño consistentes.',
    results: 'Aplicación desplegada en Cloudflare Pages con visor 3D interactivo del casco oficial de cada equipo, especificaciones Rally1 (01 / THE PADDOCK), alineación de pilotos (02 / THE LINE-UP), calendario de 14 países con tacómetro RPM (03 / THE ROUTE) y tabla en vivo de Pilotos y Constructores.',
    repoUrl: null,
    demoUrl: 'https://wrc-velocity.pages.dev/'
  },
  {
    id: 'escuelatest',
    member: 'yael',
    author: 'Yael Isaí Martínez Piñera',
    featured: true,
    image: 'assets/img/project-escuelatest.svg',
    alt: 'Sistema de Gestión Escolar EscuelaTest con dashboards por rol y gráficas académicas',
    title: 'EscuelaTest — Sistema de Gestión Escolar',
    summary: 'Plataforma web integral en PHP y MySQL/MariaDB con control de acceso por roles (Administrador, Maestro y Alumno) para gestionar carreras, grupos, materias, inscripciones, calificaciones parciales y riesgo académico.',
    contribution: 'Participó en equipo de 6 integrantes en el desarrollo modular del sistema, validaciones frontend/backend, prevención de duplicados en base de datos, control de sesiones, respaldos SQL y pruebas de seguridad (ataque y defensa).',
    architecture: 'Arquitectura modular en PHP (admin/, maestro/, alumno/, auth/, config/, includes/) sobre MySQL/MariaDB con tablas relacionales (usuarios, materias, calificaciones, grupos, carreras, inscripciones) y restricciones UNIQUE. Frontend responsivo con HTML5, CSS3, JavaScript, Bootstrap, Chartist y notificaciones Toastr; seguridad con prepared statements (bind_param()), htmlspecialchars(), bloqueo de IPs, límite de intentos de login y bitácora de sesiones.',
    technologies: ['PHP', 'MySQL / MariaDB', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'Chartist', 'Toastr'],
    problems: 'Duplicidad de registros (correos, materias y dobles calificaciones), captura fuera de rango (0–10), falta de trazabilidad de sesiones y vulnerabilidades detectadas en pruebas de ataque y defensa.',
    results: 'Sistema desplegado en producción con recuperación del 100 % de la información académica mediante respaldos SQL, cálculo automático de promedio final (P1+P2+P3)/3, alertas de riesgo académico (< 6) y reportes exportables.',
    repoUrl: null,
    demoUrl: 'https://minimalcodetest.com/deisi/escuela/escuelaTest/auth/login.php'
  },
  {
    id: 'etl-ssis',
    member: 'yael',
    author: 'Yael Isaí Martínez Piñera',
    featured: false,
    image: 'assets/img/project-etl-ssis.svg',
    alt: 'Flujo ETL multidestino hacia SQL Server, MySQL y Excel',
    title: 'Integración de Datos Multidestino (SSIS / ETL)',
    summary: 'Pipeline ETL en SSIS con mapeo de columnas y Conditional Split hacia SQL Server, MySQL y Excel.',
    contribution: 'Configuró las conexiones, el mapeo de columnas y reglas de Conditional Split resolviendo errores de tipos y validando consistencia.',
    architecture: 'Paquete SSIS con extracción relacional, transformación condicional y carga paralela hacia tres destinos heterogéneos.',
    technologies: ['SSIS', 'SQL Server', 'MySQL', 'Excel'],
    problems: 'Inconsistencias de tipos de datos y errores de mapeo al sincronizar múltiples motores y hojas de cálculo.',
    results: 'Carga consistente validada en SQL Server, MySQL y Excel.',
    repoUrl: null,
    demoUrl: null
  },
  {
    id: 'servidores-yael',
    member: 'yael',
    author: 'Yael Isaí Martínez Piñera',
    featured: false,
    image: 'assets/img/project-servidores-yael.svg',
    alt: 'Administración de servidores Windows Server, Ubuntu y SSH',
    title: 'Administración de Servidores, Redes Virtuales y Despliegue',
    summary: 'Administración de Active Directory, GPO, redes virtuales y acceso SSH en Windows Server y Ubuntu Server.',
    contribution: 'Administró usuarios, políticas GPO, redes virtuales y acceso SSH en entornos virtualizados; configuró hosting externo para despliegue web.',
    architecture: 'Entorno virtualizado en VirtualBox con Windows Server (AD/GPO), Ubuntu Server vía SSH y publicación en hosting externo.',
    technologies: ['Windows Server', 'Active Directory', 'GPO', 'Ubuntu Server', 'VirtualBox', 'SSH'],
    problems: 'Falta de gestión centralizada de identidades y acceso remoto seguro en prácticas académicas.',
    results: 'Políticas de grupo operativas y aplicación web académica desplegada en línea.',
    repoUrl: null,
    demoUrl: null
  },
  {
    id: 'agenda-maui',
    member: 'juan-pablo',
    author: 'Juan Pablo Montalvo García',
    featured: false,
    image: 'assets/img/project-agenda-maui.svg',
    alt: 'Aplicación multiplataforma de agenda conectada a Python y MySQL',
    title: 'Proyecto de Agenda (.NET MAUI, Python y MySQL)',
    summary: 'Aplicación conectada a base de datos MySQL y backend en Python con flujo de registro, consulta y actualización.',
    contribution: 'Desarrolló y configuró la aplicación conectada a MySQL y Python, documentando la configuración/migración del entorno.',
    architecture: 'Cliente multiplataforma en .NET MAUI (C#) comunicado con servicios en Python y base de datos relacional MySQL.',
    technologies: ['.NET MAUI', 'C#', 'Python', 'MySQL'],
    problems: 'Dificultad para replicar la configuración del entorno de base de datos entre máquinas de desarrollo.',
    results: 'Flujo funcional de registro, consulta y actualización de datos con entorno documentado.',
    repoUrl: null,
    demoUrl: null
  },
  {
    id: 'api-postman',
    member: 'juan-pablo',
    author: 'Juan Pablo Montalvo García',
    featured: false,
    image: 'assets/img/project-api-postman.svg',
    alt: 'Gestión de repositorios con SSH y pruebas de API en Postman',
    title: 'Gestión de Repositorios y Pruebas de API (GitHub, SSH, Postman)',
    summary: 'Acceso seguro mediante SSH en GitHub y verificación de endpoints e integración con Postman.',
    contribution: 'Configuró el acceso por llaves SSH en GitHub y ejecutó pruebas de endpoints/integración en proyectos colaborativos.',
    architecture: 'Flujo Git sobre SSH conectado a colecciones de pruebas HTTP en Postman.',
    technologies: ['Git', 'GitHub (SSH)', 'Postman'],
    problems: 'Fallas de autenticación en repositorios y falta de verificación ordenada de peticiones API.',
    results: 'Control de versiones organizado y validación sistemática de endpoints.',
    repoUrl: null,
    demoUrl: null
  },
  {
    id: 'redes-cisco',
    member: 'juan-pablo',
    author: 'Juan Pablo Montalvo García',
    featured: false,
    image: 'assets/img/project-redes-cisco.svg',
    alt: 'Topologías IPv4 e IPv6 en Cisco Packet Tracer',
    title: 'Direccionamiento IPv4/IPv6 y Diagnóstico de Red',
    summary: 'Prácticas de direccionamiento de red IPv4/IPv6, configuración de routers/switches y diagnóstico básico.',
    contribution: 'Implementó esquemas de direccionamiento IPv4/IPv6 y solucionó fallos básicos de conectividad en Cisco Packet Tracer.',
    architecture: 'Topología de red simulada con routers, switches y subredes dual-stack IPv4/IPv6.',
    technologies: ['Cisco Packet Tracer', 'IPv4 / IPv6', 'Routers & Switches'],
    problems: 'Errores de conectividad entre subredes y configuración de dispositivos de capa 2 y 3.',
    results: 'Conectividad verificada bajo criterios de Cisco Networking Academy.',
    repoUrl: null,
    demoUrl: null
  },
  {
    id: 'site-monitor',
    member: 'emmanuel',
    author: 'Juan Emmanuel Rosales Fernández',
    featured: true,
    image: 'assets/img/project-site-monitor.svg',
    alt: 'Sistema IoT SITE MONITOR con placa ESP32-S3 y sensor BME280',
    title: 'SITE MONITOR — Sistema IoT de Monitoreo Ambiental',
    summary: 'Circuito físico y sistema IoT con ESP32-S3 y sensor BME280 con alertas por Telegram, microSD y panel web local.',
    contribution: 'Diseñó y ensambló el circuito físico y programó el sistema completo de mediciones, alertas, registros y panel web local.',
    architecture: 'Microcontrolador ESP32-S3 leyendo sensor BME280, guardando logs en microSD, sirviendo panel HTTP local y enviando alertas vía Telegram.',
    technologies: ['ESP32-S3', 'C++', 'BME280', 'Wi-Fi', 'microSD', 'Telegram'],
    problems: 'Necesidad de monitoreo ambiental continuo con respaldo local ante interrupciones de red.',
    results: 'Prototipo funcional desarrollado durante servicio social en el ITESI (oct. 2026).',
    repoUrl: null,
    demoUrl: null
  },
  {
    id: 'kiwpos',
    member: 'emmanuel',
    author: 'Juan Emmanuel Rosales Fernández',
    featured: false,
    image: 'assets/img/project-kiwpos.svg',
    alt: 'Aplicación móvil KiwPOS en Flutter para ventas y tickets térmicos',
    title: 'KiwPOS — Aplicación de Ventas y Tickets Térmicos',
    summary: 'App móvil individual de punto de venta con catálogo de productos, tickets térmicos y control de accesos.',
    contribution: 'Desarrolló individualmente toda la aplicación en Flutter/Dart con almacenamiento SQLite y sincronización en Firebase Firestore.',
    architecture: 'App Flutter con persistencia local SQLite, respaldo en Firebase Cloud Firestore e impresión de tickets térmicos.',
    technologies: ['Flutter', 'Dart', 'SQLite', 'Firebase Firestore'],
    problems: 'Falta de registro ágil de ventas y emisión de tickets en operación diaria de negocio.',
    results: 'En uso real generando aproximadamente 30–50 tickets por cada 100 clientes del negocio (jun. 2026).',
    repoUrl: null,
    demoUrl: null
  },
  {
    id: 'hydrohero-iot',
    member: 'emmanuel',
    author: 'Juan Emmanuel Rosales Fernández',
    featured: false,
    image: 'assets/img/project-hydrohero-iot.svg',
    alt: 'Videojuego educativo HydroHero con control ESP32',
    title: 'HydroHero — Videojuego Educativo (Lógica & ESP32)',
    summary: 'Videojuego de plataformas sobre el cuidado del agua desarrollado en Python/Pygame con integración ESP32.',
    contribution: 'Programó la mayor parte de la lógica del videojuego en Python/Pygame y su enlace con el hardware ESP32.',
    architecture: 'Motor 2D en Pygame comunicado con módulo ESP32 para interacción física.',
    technologies: ['Python', 'Pygame', 'ESP32'],
    problems: 'Crear una experiencia educativa atractiva sobre el uso responsable del agua.',
    results: 'Reconocido con el 3.er lugar en concurso universitario (evaluación nov. 2025, premiación may. 2026).',
    repoUrl: null,
    demoUrl: null
  },
  {
    id: 'legends-of-pop',
    member: 'angel',
    author: 'Ángel Uriel Valadez Zúñiga',
    featured: true,
    image: 'assets/img/project-legends-of-pop.svg',
    alt: 'Sitio web interactivo Legends of Pop con visor 3D',
    title: 'Legends of Pop — Sitio Web Interactivo con Visor 3D',
    summary: 'Sitio responsivo con índice y 20 páginas de artistas, animaciones Anime.js y 20 modelos 3D (.glb) en Cloudflare Workers.',
    contribution: 'En equipo de 4 integrantes, estructuró el sitio, implementó animaciones con Anime.js, integró 20 modelos 3D y modales accesibles por teclado.',
    architecture: 'Sitio multipágina estático (HTML5/CSS3/JS) con Google Model Viewer (.glb) y despliegue en Cloudflare Workers.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Anime.js', 'Google Model Viewer', 'Cloudflare Workers'],
    problems: 'Integrar 20 modelos 3D y líneas de tiempo manteniendo fluidez y accesibilidad por teclado en modales.',
    results: 'Despliegue público operativo en Cloudflare Workers (septiembre 2026).',
    repoUrl: null,
    demoUrl: 'https://legendsofpop.informatic.workers.dev'
  },
  {
    id: 'baps-ia',
    member: 'angel',
    author: 'Ángel Uriel Valadez Zúñiga',
    featured: false,
    image: 'assets/img/project-baps-ia.svg',
    alt: 'Prototipo autónomo BAPS en Raspberry Pi con cámara IA',
    title: 'BAPS — Videojuego Autónomo con Cámara IA en Raspberry Pi',
    summary: 'Prototipo autónomo con cámara de inteligencia artificial y pantalla táctil de 7" operado por gestos de mano.',
    contribution: 'Configuró la plataforma Raspberry Pi, SO y cámara IA, e implementó en Python el reconocimiento de gestos para saltar, agacharse y mover el cursor.',
    architecture: 'Raspberry Pi OS + pantalla LCD táctil 7" + cámara IA procesada en Python con visión por computadora.',
    technologies: ['Python', 'Visión por Computadora', 'Raspberry Pi OS', 'Pantalla LCD 7"'],
    problems: 'Fallos de detección gestual ante baja iluminación o movimientos rápidos.',
    results: 'Operación autónoma sin periféricos externos calibrada durante la estancia Verano Delfín 2026.',
    repoUrl: null,
    demoUrl: null
  },
  {
    id: 'hydrohero-ui',
    member: 'angel',
    author: 'Ángel Uriel Valadez Zúñiga',
    featured: false,
    image: 'assets/img/project-hydrohero-ui.svg',
    alt: 'Interfaz y menús de HydroHero presentados en TrackTalent JAPAMI',
    title: 'HydroHero — Interfaz, Menús y Pruebas (TrackTalent JAPAMI)',
    summary: 'Diseño de menús principales y pruebas funcionales en Python (Spyder) para videojuego controlado por mano.',
    contribution: 'Diseñó los menús (Jugar, Tutorial, Salir), ejecutó pruebas funcionales en Spyder y presentó el prototipo ante JAPAMI.',
    architecture: 'Interfaz en Python (Spyder) acoplada a módulo de control por movimiento de mano.',
    technologies: ['Python (IDE Spyder)', 'Control por Movimiento de Mano'],
    problems: 'Asegurar usabilidad inmediata y estabilidad durante la evaluación en vivo.',
    results: '3.er lugar en el certamen TrackTalent ante representantes de JAPAMI (2025).',
    repoUrl: null,
    demoUrl: null
  },
  {
    id: 'peoplelink',
    member: 'luis-fernando',
    author: 'Luis Fernando Santos Guerrero',
    featured: true,
    image: 'assets/img/project-peoplelink.svg',
    alt: 'Gestor web PeopleLink de empleados y nóminas',
    title: 'PeopleLink — Gestor Web de Empleados y Nóminas',
    summary: 'Aplicación web administrativa en PHP y MySQL con inicio de sesión seguro, catálogo de personal y cálculo de nóminas.',
    contribution: 'Diseñó y desarrolló la aplicación web e integró la interfaz en AdminLTE con la base de datos relacional MySQL en PHP.',
    architecture: 'Backend PHP conectado a MySQL con frontend administrativo responsivo basado en AdminLTE, HTML5, CSS3 y JavaScript.',
    technologies: ['PHP', 'MySQL', 'AdminLTE', 'JavaScript', 'HTML5', 'CSS3'],
    problems: 'Control disperso de personal, permisos y cálculo de nóminas quincenales.',
    results: 'Agilizó el registro administrativo y la consulta de periodos de nómina (2024–2025).',
    repoUrl: null,
    demoUrl: null
  },
  {
    id: 'windows-ad',
    member: 'luis-fernando',
    author: 'Luis Fernando Santos Guerrero',
    featured: false,
    image: 'assets/img/project-windows-ad.svg',
    alt: 'Infraestructura Windows Server 2022 con Active Directory y CA',
    title: 'Infraestructura Windows Server 2022 y Active Directory',
    summary: 'Controlador de dominio principal y de respaldo con AD DS, DNS, replicación, GPO y entidad certificadora HTTPS.',
    contribution: 'Implementó en VirtualBox los dos servidores Windows Server 2022 y configuró AD DS, DNS, GPO y la CA local para HTTPS.',
    architecture: 'Topología virtualizada de doble controlador de dominio con replicación de usuarios y PKI interna.',
    technologies: ['Windows Server 2022', 'VirtualBox', 'AD DS', 'DNS', 'GPO', 'CA / HTTPS'],
    problems: 'Simular una red empresarial centralizada con alta disponibilidad de directorio y cifrado HTTPS interno.',
    results: 'Acceso seguro bajo HTTPS y replicación funcional en entorno de pruebas (2026).',
    repoUrl: null,
    demoUrl: null
  },
  {
    id: 'ra-autocad',
    member: 'luis-fernando',
    author: 'Luis Fernando Santos Guerrero',
    featured: false,
    image: 'assets/img/project-ra-autocad.svg',
    alt: 'Visualizador 3D de maquinaria industrial en Realidad Aumentada',
    title: 'Visualizador 3D de Maquinaria Industrial en RA',
    summary: 'Proyección de modelos mecánicos de AutoCAD 3D en Realidad Aumentada mediante cámara móvil.',
    contribution: 'Coordinó un equipo de 5 integrantes y modeló las piezas mecánicas tridimensionales en AutoCAD 3D.',
    architecture: 'Modelado paramétrico en AutoCAD 3D exportado a visor móvil de Realidad Aumentada.',
    technologies: ['AutoCAD 3D', 'Realidad Aumentada'],
    problems: 'Fallas de reconocimiento visual durante la proyección móvil de piezas.',
    results: '1.º Lugar en la 1.ª Edición de la Feria de Mecatrónica del CECyTE Plantel Irapuato (junio 2022).',
    repoUrl: null,
    demoUrl: null
  }
];

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  renderCatalogProjects('all');
  initProjectFilters();
  initProjectModal();
  initMemberRouter();
  initContactForm();
});

/* ==========================================================================
   4. NAVEGACIÓN MÓVIL ACCESIBLE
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
   5. RENDERIZADO DE TARJETAS DE PROYECTO (CON ENLACES HONESTOS)
   ========================================================================== */
function createProjectCardElement(project, showContribution = false) {
  const article = document.createElement('article');
  article.className = `project-card${project.featured ? ' is-featured' : ''}`;
  article.dataset.member = project.member;

  const img = document.createElement('img');
  img.src = project.image;
  img.alt = project.alt;
  img.width = 480;
  img.height = 300;
  img.loading = 'lazy';

  const body = document.createElement('div');
  body.className = 'project-body';

  const meta = document.createElement('div');
  meta.className = 'project-meta';

  const author = document.createElement('span');
  author.className = 'project-author';
  author.textContent = project.author;
  meta.appendChild(author);

  if (project.featured) {
    const badge = document.createElement('span');
    badge.className = 'project-badge-featured';
    badge.textContent = 'Destacado';
    meta.appendChild(badge);
  }

  const title = document.createElement('h3');
  title.className = 'project-title';
  title.textContent = project.title;

  const desc = document.createElement('p');
  desc.className = 'project-desc';
  desc.textContent = project.summary;

  body.append(meta, title, desc);

  if (showContribution) {
    const contrib = document.createElement('p');
    contrib.className = 'project-contribution';
    contrib.textContent = project.contribution;
    body.appendChild(contrib);
  }

  const badges = document.createElement('ul');
  badges.className = 'badge-list';
  badges.setAttribute('aria-label', `Tecnologías usadas en ${project.title}`);
  project.technologies.forEach((tech) => {
    const li = document.createElement('li');
    li.textContent = tech;
    badges.appendChild(li);
  });

  const actions = document.createElement('div');
  actions.className = 'project-actions';

  const detailBtn = document.createElement('button');
  detailBtn.type = 'button';
  detailBtn.className = 'btn btn-primary btn-sm';
  detailBtn.dataset.openProject = project.id;
  detailBtn.textContent = 'Detalle técnico';
  actions.appendChild(detailBtn);

  // Solo mostrar enlace "Repositorio" si existe un repositorio específico del proyecto
  if (project.repoUrl) {
    const repoLink = document.createElement('a');
    repoLink.href = project.repoUrl;
    repoLink.target = '_blank';
    repoLink.rel = 'noopener noreferrer';
    repoLink.className = 'project-link';
    repoLink.textContent = 'Repositorio';
    actions.appendChild(repoLink);
  }

  // Solo mostrar enlace "Demo en vivo" si existe una URL pública real
  if (project.demoUrl) {
    const demoLink = document.createElement('a');
    demoLink.href = project.demoUrl;
    demoLink.target = '_blank';
    demoLink.rel = 'noopener noreferrer';
    demoLink.className = 'project-link';
    demoLink.textContent = 'Demo en vivo';
    actions.appendChild(demoLink);
  }

  body.append(badges, actions);
  article.append(img, body);
  return article;
}

function renderCatalogProjects(filterKey) {
  const grid = document.getElementById('catalog-projects-grid');
  const statusEl = document.getElementById('filter-status');
  if (!grid) return;

  const filtered = filterKey === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter((p) => p.member === filterKey);

  grid.replaceChildren(...filtered.map((p) => createProjectCardElement(p, false)));

  if (statusEl) {
    statusEl.textContent = `Mostrando ${filtered.length} proyectos.`;
  }
}

function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  if (!filterButtons.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const memberKey = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });
      renderCatalogProjects(memberKey);
    });
  });
}

/* ==========================================================================
   6. ENRUTADOR DE VISTA INDIVIDUAL POR INTEGRANTE (#integrante=<id>)
   ========================================================================== */
function initMemberRouter() {
  const teamView = document.getElementById('team-overview-view');
  const profileView = document.getElementById('member-profile-view');
  const backBtn = document.getElementById('back-to-team');
  const copyBtn = document.getElementById('copy-profile-link');
  const copyStatus = document.getElementById('copy-status');
  const brandHome = document.getElementById('brand-home');

  if (!teamView || !profileView) return;

  const renderMemberView = (memberId) => {
    const member = MEMBERS_DATA[memberId];
    if (!member) {
      showTeamView(false);
      return;
    }

    document.getElementById('profile-avatar').src = member.avatar;
    document.getElementById('profile-avatar').alt = `Iniciales de ${member.name}`;
    document.getElementById('profile-role').textContent = member.role;
    const nameHeading = document.getElementById('profile-name');
    nameHeading.textContent = member.name;
    nameHeading.setAttribute('tabindex', '-1');
    document.getElementById('profile-degree').textContent = member.degree;
    document.getElementById('profile-bio').textContent = member.bio;

    const cvLink = document.getElementById('profile-cv');
    cvLink.href = member.cv;

    const channelsEl = document.getElementById('profile-channels');
    channelsEl.replaceChildren(
      ...member.channels.map((ch) => {
        if (ch.href) {
          const a = document.createElement('a');
          a.href = ch.href;
          a.textContent = ch.label;
          if (ch.external) {
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
          }
          return a;
        }
        const span = document.createElement('span');
        span.textContent = ch.label;
        return span;
      })
    );

    // Proyectos propios con su contribución específica
    const memberProjects = PROJECTS_DATA.filter((p) => p.member === memberId);
    document.getElementById('profile-projects-grid').replaceChildren(
      ...memberProjects.map((p) => createProjectCardElement(p, true))
    );

    // Habilidades propias (sin barras de porcentaje)
    const skillsGrid = document.getElementById('profile-skills-grid');
    skillsGrid.replaceChildren(
      ...member.skills.map((group) => {
        const card = document.createElement('article');
        card.className = 'skill-category';

        const header = document.createElement('div');
        header.className = 'skill-header';
        const h3 = document.createElement('h3');
        h3.textContent = group.category;
        header.appendChild(h3);

        const ul = document.createElement('ul');
        ul.className = 'skill-items';
        group.items.forEach((item) => {
          const li = document.createElement('li');
          li.textContent = item;
          ul.appendChild(li);
        });

        card.append(header, ul);
        return card;
      })
    );

    // Formación académica y logros propios
    const timelineEl = document.getElementById('profile-timeline');
    timelineEl.replaceChildren(
      ...member.timeline.map((entry) => {
        const li = document.createElement('li');
        li.className = 'timeline-item';

        const date = document.createElement('span');
        date.className = 'timeline-date';
        date.textContent = entry.date;

        const content = document.createElement('div');
        content.className = 'timeline-content';

        const tag = document.createElement('span');
        tag.className = 'timeline-tag';
        tag.textContent = entry.tag;

        const h3 = document.createElement('h3');
        h3.textContent = entry.title;

        const p = document.createElement('p');
        p.textContent = entry.desc;

        content.append(tag, h3, p);
        li.append(date, content);
        return li;
      })
    );

    teamView.hidden = true;
    profileView.hidden = false;
    copyStatus.textContent = '';
    document.title = `${member.shortName} | Portafolio Profesional U3`;
    window.scrollTo({ top: 0, behavior: 'auto' });
    nameHeading.focus({ preventScroll: true });
  };

  const showTeamView = (scrollTop = true) => {
    profileView.hidden = true;
    teamView.hidden = false;
    document.title = 'Portafolio Profesional U3 | Talento ITESI';
    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const syncFromHash = () => {
    const hash = window.location.hash;
    if (hash.startsWith('#integrante=')) {
      const memberId = hash.replace('#integrante=', '').trim();
      renderMemberView(memberId);
    } else {
      showTeamView(false);
    }
  };

  window.addEventListener('hashchange', syncFromHash);
  syncFromHash();

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      window.location.hash = 'integrantes';
    });
  }

  if (brandHome) {
    brandHome.addEventListener('click', () => {
      showTeamView(true);
    });
  }

  document.querySelectorAll('[data-nav-home]').forEach((link) => {
    link.addEventListener('click', () => {
      if (!profileView.hidden) {
        showTeamView(false);
      }
    });
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        copyStatus.textContent = 'Enlace copiado.';
      } catch {
        copyStatus.textContent = 'Copia la URL desde la barra del navegador.';
      }
    });
  }
}

/* ==========================================================================
   7. MODAL NATIVO <dialog> PARA DETALLE TÉCNICO DE PROYECTO
   ========================================================================== */
function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('modal-close');
  if (!modal) return;

  const elAuthor = document.getElementById('modal-author');
  const elTitle = document.getElementById('modal-title');
  const elContrib = document.getElementById('modal-contribution');
  const elArch = document.getElementById('modal-architecture');
  const elTech = document.getElementById('modal-tech');
  const elProblems = document.getElementById('modal-problems');
  const elResults = document.getElementById('modal-results');
  const elGithub = document.getElementById('modal-github');
  const elDemo = document.getElementById('modal-demo');
  const elFooter = document.getElementById('modal-footer-links');

  const openProjectModal = (projectId) => {
    const data = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!data) return;

    elAuthor.textContent = data.featured ? `${data.author} · Destacado` : data.author;
    elTitle.textContent = data.title;
    elContrib.textContent = data.contribution;
    elArch.textContent = data.architecture;
    elProblems.textContent = data.problems;
    elResults.textContent = data.results;

    elTech.replaceChildren(
      ...data.technologies.map((tech) => {
        const li = document.createElement('li');
        li.textContent = tech;
        return li;
      })
    );

    if (data.repoUrl) {
      elGithub.href = data.repoUrl;
      elGithub.hidden = false;
    } else {
      elGithub.hidden = true;
    }

    if (data.demoUrl) {
      elDemo.href = data.demoUrl;
      elDemo.hidden = false;
    } else {
      elDemo.hidden = true;
    }

    elFooter.hidden = !data.repoUrl && !data.demoUrl;
    modal.showModal();
  };

  // Delegación de eventos para soportar tarjetas tanto en catálogo como en vista individual
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-project]');
    if (btn) {
      openProjectModal(btn.dataset.openProject);
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => modal.close());
  }

  modal.addEventListener('close', () => {
    modal.returnValue = '';
  });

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
   8. FORMULARIO DE CONTACTO HONESTO (VALIDACIÓN + MAILTO PRELLENADO)
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const recipientSelect = document.getElementById('contact-recipient');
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
      formStatus.textContent = 'Revisa los campos marcados antes de continuar.';
      formStatus.classList.add('is-error');
      firstInvalid.focus();
      return;
    }

    const recipient = recipientSelect.value;
    const senderName = nameInput.value.trim();
    const senderEmail = emailInput.value.trim();
    const msgBody = messageInput.value.trim();

    const subject = encodeURIComponent(`[Portafolio U3] Contacto de ${senderName}`);
    const body = encodeURIComponent(
      `Nombre: ${senderName}\nCorreo de respuesta: ${senderEmail}\n\nMensaje:\n${msgBody}`
    );

    formStatus.textContent = `Abriendo tu cliente de correo para enviar el mensaje a ${recipient}...`;
    formStatus.classList.add('is-success');
    window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
  });
}
