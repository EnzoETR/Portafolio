// Proyectos en pausa. Se conservan fuera de la web publicada y del CV.
import desertCover from '../assets/PortadaLeyDelDesierto.png'
import desertGameplay from '../assets/JuegoLeyDelDesierto.png'
import desertMap from '../assets/MapasLeyDelDesierto.png'

const desertGallery = [
  { src: desertGameplay, alt: 'Partida de Ley del Desierto con vista cenital, inventario y recursos' },
  { src: desertMap, alt: 'Selección de zonas del mapa del desierto' },
]

const impostorImages = import.meta.glob('../assets/impostor*.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })

export const archivedProjects = [
  {
    id: 'ley-del-desierto',
    enabled: false,
    title: 'Ley del Desierto',
    category: 'Videojuego 3D',
    description: 'Juego de supervivencia en mundo abierto, con vista cenital 3D y ambientación en el Viejo Oeste.',
    details: 'Combina recolección de recursos, construcción y disparos. Desarrollado en Unity con C#, incorpora música, efectos de sonido y shaders para la ambientación visual y sonora.',
    technologies: ['Unity', 'C#', 'Shaders'],
    contribution: '',
    image: desertCover ?? null,
    imageAlt: 'Portada de Ley del Desierto',
    gallery: desertGallery,
    repositoryUrl: '',
    demoUrl: '',
  },
  {
    id: 'juego-impostor',
    enabled: false,
    title: 'El impostor',
    category: 'Aplicación móvil',
    description: 'Aplicación móvil del juego del impostor, desarrollada con React Native y Expo.',
    details: 'Proyecto de desarrollo móvil con React Native y Expo, utilizando Android Studio como parte del entorno de trabajo.',
    technologies: ['React Native', 'Expo', 'Android Studio'],
    contribution: '',
    image: Object.values(impostorImages)[0] ?? null,
    imageAlt: 'Diseño de la interfaz de El impostor realizado en Canva',
    imageCaption: 'Diseño de la interfaz realizado en Canva.',
    showCoverInDetails: true,
    repositoryUrl: '',
    demoUrl: '',
  },
]
