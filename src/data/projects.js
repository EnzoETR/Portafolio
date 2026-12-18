import plannerCover from '../assets/planificador.png'

// Portada, capturas y video del simulador.
const simulatorImages = import.meta.glob(['../assets/simulador*.{png,jpg,jpeg,webp}', '../assets/*Simulador*.{png,jpg,jpeg,webp}'], { eager: true, query: '?url', import: 'default' })
const simulatorVideos = import.meta.glob('../assets/simulador*.{mp4,webm}', { eager: true, query: '?url', import: 'default' })
const simulatorCover = simulatorImages['../assets/simulador.png'] ?? Object.values(simulatorImages)[0]
const simulatorGallery = Object.entries(simulatorImages)
  .filter(([path]) => path !== '../assets/simulador.png')
  .map(([path, src]) => {
    const name = path.split('/').pop().toLowerCase()
    let title = 'Vista de la simulación'
    let order = 3
    if (name.startsWith('menu')) {
      title = 'Menú y configuración'
      order = 0
    } else if (name.startsWith('metricas')) {
      title = 'Registro de métricas y estadísticas'
      order = 1
    } else if (name.startsWith('resultado')) {
      title = 'Resultados de la sesión'
      order = 2
    }
    return { src, alt: title, order }
  })
  .sort((a, b) => a.order - b.order)

const barracaImages = import.meta.glob('../assets/barraca.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })

export const projects = [
  {
    id: 'planificador-docente',
    title: 'Planificador docente con IA',
    category: 'Pasantía · Proyecto con ANEP',
    year: '2026',
    contribution: 'Implementé la base de datos y los modos de lectura y edición. Agregué la opción de compartir planificaciones y optimicé los tiempos de respuesta.',
    description: 'El docente puede revisar las sugerencias de la IA y exportar su planificación en DOCX o PDF.',
    details: 'En un equipo de tres, definimos junto con ANEP las etapas de la planificación, desde las metas de aprendizaje hasta la evaluación. La interfaz en Angular se comunica con una API en Python y FastAPI. A través de Ollama, un modelo local sugiere actividades y reformula textos.',
    technologies: ['Angular', 'Python', 'FastAPI', 'Ollama'],
    artwork: 1,
    embeddedDemo: true,
    image: plannerCover,
    imageAlt: 'Interfaz de planificación docente con las etapas de elaboración del documento',
    repositoryUrl: '',
    demoUrl: 'https://tip-pgpu-2026-2.tipyenaccion.net/',
  },
  {
    id: 'simulador-conduccion',
    title: 'Simulador de conducción',
    category: 'Proyecto final · Realidad virtual',
    year: '2026',
    contribution: 'En Unity, ajusté los efectos visuales que simulan la visión borrosa y doble por consumo de alcohol y mejoré los mapas de conducción.',
    description: 'El simulador registra métricas de velocidad, colisiones y tiempos de reacción. Un panel en Flask permite consultar las estadísticas de cada sesión.',
    details: 'En el proyecto final trabajamos en un equipo de cuatro sobre un simulador de seguridad vial. La nueva versión funciona con Meta Quest 3 o con varios monitores. El panel web en Python consulta los datos de SQLite para filtrar sesiones, graficar la velocidad y mostrar cuánto tiempo se superó el límite.',
    technologies: ['Unity', 'C#', 'Python', 'Flask', 'SQLite', 'Blender', 'OpenXR'],
    artwork: 0,
    video: Object.values(simulatorVideos)[0],
    gallery: simulatorGallery,
    image: simulatorCover ?? null,
    imageAlt: 'Vista aérea del escenario del simulador de conducción',
    repositoryUrl: '',
    demoUrl: '',
  },
  {
    id: 'barraca-lena',
    title: 'Barraca de leña',
    category: 'Aplicación web privada',
    year: '2026',
    contribution: 'Desarrollé el panel de estadísticas de ventas y el mapa de reparto.',
    description: 'El sistema calcula la ruta de entrega a partir de la ubicación de cada pedido.',
    details: 'Junto con dos compañeros, desarrollé una aplicación para centralizar los pedidos que la barraca recibía por teléfono y mensajería. Los clientes eligen la leña, la cantidad y el horario de entrega. El comercio administra los productos y actualiza el estado de los pedidos desde una interfaz en React conectada a un backend en Java y Spring Boot.',
    technologies: ['Java', 'Spring Boot', 'React', 'Tailwind CSS'],
    accessNote: 'La aplicación es privada. Solo se muestra la portada para preservar la información del comercio y sus clientes.',
    showCoverInDetails: true,
    image: Object.values(barracaImages)[0] ?? null,
    imageAlt: 'Portada del gestor de pedidos de la barraca de leña',
    repositoryUrl: '',
    demoUrl: '',
  },
].filter((project) => project.enabled !== false)
