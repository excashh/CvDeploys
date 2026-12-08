# Portafolio Profesional U3 — Talento ITESI

Sitio web profesional, responsivo y accesible que reúne los currículums, proyectos técnicos, habilidades y formación académica de **5 estudiantes de Ingeniería en Sistemas Computacionales e Informática** del **Instituto Tecnológico Superior de Irapuato (ITESI)**.

Diseñado como carta de presentación para reclutadores, residencias profesionales y clientes, listo para publicarse en **GitHub Pages**, **Netlify** o **Vercel** sin dependencias ni procesos de compilación.

---

## Integrantes del Equipo

1. **Yael Isaí Martínez Piñera** — Desarrollo Web, Bases de Datos & ETL
2. **Juan Pablo Montalvo García** — Redes, Infraestructura & Soporte TI
3. **Juan Emmanuel Rosales Fernández** — Electrónica, Automatización & IoT
4. **Ángel Uriel Valadez Zúñiga** — Desarrollo Web, Visión por Computadora & Cloud
5. **Luis Fernando Santos Guerrero** — Administración de Servidores, Redes & Backend PHP

---

## Características Principales

- **Portada editorial simplificada**: Presentación concisa del equipo con acceso directo a los 5 perfiles.
- **Vista individual compartible por integrante (`#integrante=<id>`)**: Cada estudiante cuenta con su propia vista con URL compartible (`#integrante=yael`, `#integrante=juan-pablo`, `#integrante=emmanuel`, `#integrante=angel`, `#integrante=luis-fernando`), separando su presentación, sus 3 proyectos con contribución específica, sus habilidades propias, su formación/certificaciones y descarga de **CV real en PDF**.
- **Catálogo de Proyectos (15 proyectos) con enlaces verificados**: Filtro por integrante, modal nativo (`<dialog>`) con ficha técnica y botones **Repositorio** / **Demo en vivo** únicamente cuando existen URLs reales (`AutoPro` y `Legends of Pop`).
- **Contacto directo y honesto**: Correos y canales verificados de cada integrante, más formulario accesible que valida los campos y abre el cliente de correo (`mailto:`) con el mensaje prellenado sin simular envíos inexistentes.
- **Accesibilidad (WCAG)**: HTML5 semántico (`header`, `nav`, `main`, `section`, `article`, `footer`), enlace de salto (*skip link*), atributos `alt`, contraste elevado y navegación completa por teclado.

---

## Arquitectura de Carpetas

```text
/
├── index.html          # Estructura semántica principal
├── css/
│   └── style.css       # Estilos Mobile First, Flexbox, Grid y variables CSS
├── js/
│   └── main.js         # Filtros, modal <dialog> y validación del formulario
├── assets/
│   ├── img/            # Avatares e ilustraciones SVG de proyectos
│   └── cv/             # Currículums reales en formato PDF
├── docs/               # Documentación adicional del proyecto
└── README.md
```

---

## Cómo Personalizar

1. **Fotografías reales**: Reemplaza los archivos en `assets/img/avatar-*.svg` por fotografías `.jpg` o `.png` y actualiza la ruta `src` en `index.html`.
2. **Enlaces de redes**: Verifica o actualiza los enlaces de GitHub, LinkedIn y correo en las tarjetas de `#integrantes` dentro de `index.html` y en `PROJECTS_DATA` dentro de `js/main.js`.
3. **Currículums PDF**: Los archivos reales ya están en `assets/cv/`. Si actualizas alguno, mantén el mismo nombre de archivo o actualiza el atributo `href` del botón **Descargar CV (PDF)**.

---

## Despliegue en GitHub Pages

1. Sube el contenido del repositorio a GitHub.
2. Ve a **Settings → Pages**.
3. En **Source**, selecciona `Deploy from a branch`, rama `main` y carpeta `/ (root)`.
4. Guarda los cambios y abre la URL pública generada por GitHub Pages.
