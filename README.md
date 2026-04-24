# 🌐 Diseño Web LC — Páginas Web en Mendoza

> Página de servicios profesionales para ofrecer diseño web a emprendedores y negocios que quieren crecer en serio. Especializada en el nicho de salud, bienestar y servicios en Mendoza y toda América Latina.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![Bootstrap Icons](https://img.shields.io/badge/Bootstrap_Icons-7952B3?style=flat&logo=bootstrap&logoColor=white)
![SEO](https://img.shields.io/badge/SEO-Schema.org-green?style=flat)
![Mobile First](https://img.shields.io/badge/Responsive-Mobile--First-brightgreen)
![Estado](https://img.shields.io/badge/Estado-Completado-success)

---

## 🚀 Ver el sitio online

**[👉 Ver página en vivo →](https://leandrocarpio.github.io/web-design-lc/)**

---

## 📋 Navegación rápida

- [¿Qué es este proyecto?](#-qué-es-este-proyecto)
- [Secciones de la página](#-secciones-de-la-página)
- [Tecnologías utilizadas](#️-tecnologías-utilizadas)
- [Arquitectura de archivos](#-arquitectura-de-archivos)
- [Decisiones técnicas](#-decisiones-técnicas)
- [Cómo usar este proyecto](#-cómo-usar-este-proyecto)
- [Contacto](#-contacto)

---

## 🎯 ¿Qué es este proyecto?

**Diseño Web LC** es mi página de servicios profesionales donde presento mi trabajo y capto clientes que necesitan una presencia digital a la altura de su negocio.

**Objetivos del sitio:**
- 💬 Generar consultas directas por WhatsApp desde cada sección
- 🔍 Posicionarse en Google con keywords locales: "páginas web Mendoza"
- 🤝 Humanizar la marca con una sección personal "Sobre mí"
- 🖼️ Mostrar el nivel del trabajo a través del portfolio con browser mockups
- 📱 Funcionar perfectamente en celular, donde ocurren la mayoría de las búsquedas

**Público objetivo:**
Emprendedores, profesionales de salud y bienestar, y pequeños negocios en Mendoza y América Latina que quieren una presencia digital profesional para captar más clientes.

---

## 📄 Secciones de la página

| Sección | Descripción |
|---|---|
| **Hero** | Título orientado a conversión, collage de proyectos con rotación CSS y trust pills |
| **¿Para quién?** | 6 cards que identifican los dolores del cliente ideal |
| **Beneficios** | Lo que obtiene el cliente, con imagen de impacto y timeline del proceso |
| **Testimonio** | Caso de estudio ficticio con métricas de resultado concretas |
| **Sobre mí** | Presentación personal con foto, historia y valores del servicio |
| **Portfolio** | 3 proyectos reales con browser mockup CSS, captura de pantalla y link en vivo |
| **Planes** | 3 tiers sin precio fijo — cotización personalizada por WhatsApp |
| **CTA** | Llamado a la acción central sobre fondo carbón |
| **FAQ** | 6 preguntas frecuentes con accordion accesible |
| **Contacto** | Página separada con formulario Formspree y métodos de contacto directo |

---

## 🛠️ Tecnologías utilizadas

- **HTML5** semántico con atributos ARIA para accesibilidad
- **CSS3** modular con variables, Flexbox y Grid
- **JavaScript** vanilla ES6 con módulos nativos (`type="module"`)
- **Bootstrap Icons** vía CDN para iconografía
- **Google Fonts** — DM Serif Display + DM Sans
- **Formspree** para el formulario de contacto sin backend
- **Schema.org JSON-LD** para SEO estructurado (Person + Service)
- **WebP** para todas las imágenes — reducción de peso mayor al 50%

---

## 📁 Arquitectura de archivos

```
web-design-lc/
│
├── index.html              # Página principal de servicios
├── contact.html            # Página de contacto con formulario
├── README.md               # Este archivo
│
└── assets/
    ├── css/
    │   ├── base.css              # Variables, reset, tipografía, animaciones
    │   ├── components.css        # Botones, cards, mockup browser, FAQ, formulario
    │   ├── layout.css            # Navbar, hero, todas las secciones, footer
    │   ├── responsive.css        # Breakpoints mobile-first (1024 / 768 / 480px)
    │   └── styles-contact.css   # Estilos específicos de contact.html
    │
    ├── js/
    │   ├── main.js         # Punto de entrada — importa e inicializa módulos
    │   ├── navbar.js       # Scroll, hamburguesa, menú mobile, smooth scroll
    │   ├── faq.js          # Accordion accesible con teclado
    │   ├── animations.js   # IntersectionObserver — reveal on scroll + contadores
    │   └── contact.js      # Formulario Formspree con validación y feedback async
    │
    └── img/
        ├── og-preview.jpg                    # Preview para redes sociales (1200×630px)
        ├── hero-lumis.webp                   # Collage hero — Lumis Clínica Estética
        ├── hero-mendoza-wine.webp            # Collage hero — Mendoza Wine
        ├── hero-libera-tu-luz-interior.webp  # Collage hero — Libera tu Luz Interior
        ├── servicios.webp                    # Sección beneficios — imagen de impacto
        ├── leandro.webp                      # Sección sobre mí — foto personal
        ├── lumis.webp                        # Portfolio — Lumis Clínica Estética
        ├── libera-tu-luz-interior.webp       # Portfolio — Libera tu Luz Interior
        └── gym.webp                          # Portfolio — El Caverna Gym
```

---

## 🎨 Decisiones técnicas

**JS modular con ES6 imports:**
el código está dividido en 5 módulos con responsabilidades claras. `main.js` actúa como punto de entrada e inicializa cada módulo. Esto permite mantener, escalar y depurar sin tocar código que no corresponde.

**CSS modular en 5 archivos:**
`base` define el sistema de diseño (variables, tipografía, reset). `components` contiene todos los elementos reutilizables. `layout` maneja la estructura de cada sección. `responsive` centraliza todos los breakpoints. `styles-contact` aísla los estilos de la página de contacto.

**Collage con rotación CSS alternada:**
las 3 cards del hero tienen inclinaciones alternadas — derecha, izquierda, derecha — usando `rotate()` y `align-self` sin JavaScript. Al hover cada card se "endereza" suavemente. En mobile el collage se oculta para mantener el hero limpio y enfocado en la conversión.

**Browser mockup CSS puro:**
el portfolio simula un navegador real (barra de dots rojo/amarillo/verde + campo de URL) usando solo CSS, sin dependencias. Al hacer hover la imagen hace scroll hacia abajo mostrando el contenido de la página.

**SEO técnico completo:**
title con keyword local, meta description, canonical, Open Graph completo con dimensiones, Twitter Card, Schema.org con entidades Person y Service, robots.txt y sitemap.xml. Preconnect a Google Fonts para reducir latencia en la carga de tipografía.

**Imágenes optimizadas:**
todas las imágenes convertidas a WebP con calidad 82, reduciendo el peso total del proyecto de ~2.9MB a 895KB. Width y height declarados en todas las imágenes para eliminar layout shift (CLS).

**CTAs con mensajes predefinidos:**
cada botón de WhatsApp tiene un mensaje contextual distinto según la sección donde se origina el click. Esto mejora la tasa de respuesta y permite identificar el nivel de intención de cada lead.

---

## 🚀 Cómo usar este proyecto

### Ver en tu computadora

**1. Clonar el repositorio:**
```bash
git clone https://github.com/leandrocarpio/web-design-lc.git
```

**2. Abrir con Live Server:**
```
- Abrí la carpeta en Visual Studio Code
- Click derecho en index.html → "Open with Live Server"
```

> ⚠️ **Importante:** este proyecto usa `type="module"` en los scripts JS, por lo que **requiere un servidor local** para funcionar. No abrás el archivo HTML directamente con doble click — usá Live Server o cualquier servidor local.

### Adaptar el formulario de contacto

El formulario usa Formspree. Para conectarlo a tu propio email:

1. Creá una cuenta en [formspree.io](https://formspree.io/)
2. Creá un nuevo formulario y copiá tu código
3. En `contact.html` buscá esta línea y reemplazá el código:

```html
<form id="contactForm" action="https://formspree.io/f/TU_CODIGO" method="POST">
```

---

## 📬 Contacto

**Leandro Carpio**
Diseñador Web y Desarrollador Frontend · Especializado en landing pages para salud y bienestar

- 📧 **Email:** leo_gabriel_carpio@hotmail.com
- 📱 **WhatsApp:** [+54 261 612-3777](https://wa.me/5492616123777)
- 💼 **LinkedIn:** [linkedin.com/in/leandrocarpio](https://www.linkedin.com/in/leandrocarpio)
- 🌐 **Portfolio:** [leandrocarpio.github.io/web-design-lc](https://leandrocarpio.github.io/web-design-lc/)

---

### ¿Te gustó el proyecto?

Si te sirvió de inspiración, dejame una ⭐ en GitHub. ¡Gracias!

---

Desarrollado por [Leandro Carpio](https://github.com/leandrocarpio) © 2025

[⬆️ Volver arriba](#-diseño-web-lc--páginas-web-en-mendoza)
