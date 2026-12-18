# Portafolio de Enzo Torres

Portafolio y currículum en español. Vite genera dos páginas con el contenido completo en HTML. React activa la galería, los modales y el efecto de tinta de la portada.

## Trabajar en local

En otra computadora, instalar las dependencias con `npm ci` y una versión de Node.js compatible con Vite.

- `npm run dev` inicia el servidor local.
- `npm run lint` revisa el código con ESLint.
- `npm test` compila y comprueba el texto de las dos páginas, los datos estructurados, las referencias locales y la presencia del PDF.
- `npm run preview` permite revisar el resultado de la última compilación.

## Publicación

Ejecutar `npm run build` o `npm test` y publicar el contenido de `dist/` en la raíz del dominio. Probar la portada, `/cv.html` y `/CV-Enzo-Torres.pdf`. El sitio estático funciona sin un servidor de Node.js en producción. Las imágenes y el video del simulador deben conservar sus rutas en `assets/`.

## Organización

| Ruta | Responsabilidad |
| --- | --- |
| `src/App.jsx` | Orden y estructura de las secciones |
| `vite.config.js` y `src/entry-server.jsx` | Generación del HTML, los metadatos y el perfil JSON-LD |
| `src/Curriculum.jsx` y `src/cv.css` | Currículum en una columna y estilos de impresión A4 |
| `src/sections/` | Inicio, proyectos, tecnologías, sobre mí y contacto |
| `src/components/layout/` | Cabecera, navegación y pie |
| `src/components/projects/` | Presentación de cada proyecto |
| `src/components/ui/` | Elementos compartidos |
| `src/data/profile.js` | Perfil, navegación, tecnologías y enlaces personales |
| `src/data/projects.js` | Descripciones, tecnologías, participación y enlaces de proyectos |
| `src/data/archivedProjects.js` | Proyectos en pausa, excluidos del sitio publicado |
| `src/assets/` | Imágenes importadas por los componentes o los datos |
| `src/index.css` | Variables visuales y estilos globales |
| `src/App.css` | Distribución de las secciones, modales y diseño adaptable |
| `public/` | Archivos con URL directa, incluido el PDF del CV |

## Editar contenido

El portafolio, el currículum web y los datos estructurados utilizan las mismas fuentes de contenido. Actualizar el perfil, la formación y las habilidades en `src/data/profile.js`. Para incluir un retrato, usar `src/assets/perfil.png` o una imagen con el mismo nombre en formato JPEG o WebP.

Cada proyecto en `src/data/projects.js` tiene un `id` único que sirve de enlace directo, por ejemplo `/#simulador-conduccion`. Usar `contribution` para el trabajo personal o en equipo, `description` para explicar qué hace el sistema y `details` para la ampliación del modal. Las imágenes llevan una descripción en `imageAlt`. Para recuperar un proyecto en pausa, importar la ficha de `archivedProjects` y activarla en la lista.

El PDF es una copia estática. Al cambiar datos, abrir `/cv.html` en el servidor local, guardar como PDF en tamaño A4 sin encabezados ni pies del navegador y actualizar `public/CV-Enzo-Torres.pdf`. Revisar que el texto se pueda seleccionar y ejecutar `npm test` antes de publicar.

## Galería de proyectos

Cada cuadro abre la ficha del proyecto. En escritorio se puede recorrer la galería con el índice y las flechas. En pantallas táctiles también se puede deslizar. La perspectiva y el desplazamiento se resuelven con CSS, respetando la preferencia de movimiento reducido.
