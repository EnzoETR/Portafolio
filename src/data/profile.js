const portraits = import.meta.glob('../assets/perfil.{png,jpg,jpeg,webp}', { eager: true, query: '?url', import: 'default' })

export const profile = {
  name: 'Enzo Torres',
  image: Object.values(portraits)[0] ?? null,
  role: 'Desarrollador de software',
  title: 'Tecnólogo en Informática',
  institution: 'Universidad Tecnológica del Uruguay (UTEC)',
  campus: 'Paysandú',
  graduationYear: '2026',
  diplomaStatus: 'Título pendiente de expedición',
  highSchoolYear: '2023',
  languages: [{ name: 'Inglés', level: 'Buen manejo general' }],
  introduction: 'Desarrollo web, inteligencia artificial y realidad virtual.',
  about: 'Desarrollo aplicaciones web con React y Angular en el frontend y con Java y Python en el backend. Durante la carrera participé en unos 10 proyectos académicos, entre ellos aplicaciones para Android y un simulador de realidad virtual.',
  portfolio: 'Para este portafolio usé HTML, CSS, JavaScript, React y Vite.',
  email: 'enzotorres141205@gmail.com',
  phone: '+598 98 858 434',
  github: 'https://github.com/EnzoETR',
  linkedin: '',
  resumeUrl: './CV-Enzo-Torres.pdf',
}

export const navigation = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'tecnologias', label: 'Tecnologías' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'contacto', label: 'Contacto' },
]

export const skillGroups = [
  { title: 'Lenguajes', items: ['Java', 'Python', 'JavaScript', 'C', 'C++', 'C#', 'Kotlin'] },
  { title: 'Frontend', items: ['HTML', 'CSS', 'React', 'Angular', 'Tailwind CSS', 'Vite'] },
  { title: 'Backend e IA', items: ['.NET', 'Spring Boot', 'FastAPI', 'Flask', 'Ollama'] },
  { title: 'Bases de datos y herramientas', items: ['PostgreSQL', 'MySQL', 'SQLite 3', 'DBeaver', 'Docker'] },
  { title: 'Desarrollo móvil', items: ['Android', 'Android Studio', 'React Native', 'Expo'] },
  { title: 'Realidad virtual y 3D', items: ['Unity', 'Blender', 'OpenXR', 'Meta Quest 3'] },
]
