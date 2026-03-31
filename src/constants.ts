import { Experience, Education, Skill, Service } from './types';


export const PERSONAL_INFO = {
  name: "Mariana Múnera Uribe",
  role: "Desarrolladora Fullstack",
  location: "Medellín, Colombia",
  phone: "3207407005",
  email: "mariana.munera.uribe@gmail.com",
  linkedin: "https://www.linkedin.com/in/mariana-munera-uribe-6615271b3?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
  github: "https://github.com/MarianaMunera1",
  summary: "Desarrolladora Fullstack con 1 año de experiencia en desarrollo de aplicaciones web, participando principalmente en el desarrollo frontend con React y en la construcción de interfaces de usuario. Tengo experiencia en la elaboración de mockups en Figma, documentación técnica y funcional, incluyendo PDDs, diccionarios de datos e historias de usuario, así como en levantamiento y análisis de requisitos. Cuento con conocimientos en desarrollo backend con Java y Spring Boot, además de experiencia participando en pruebas funcionales y trabajo en equipos ágiles bajo metodología Scrum, colaborando con diferentes áreas para asegurar la correcta implementación de las funcionalidades.",
  languages: ["Español (Nativo)", "Inglés (B1)"]
};


export const EXPERIENCES: Experience[] = [
  {
    company: "Universidad Nacional de Colombia - DINARA",
    role: "Contratista Fullstack",
    location: "Medellín, Colombia",
    period: "Septiembre 2024 – Actualidad",
    description: [
      "Desarrollo de microfrontends en React con arquitectura Single-SPA.",
      "Diseño de mockups y prototipos interactivos en Figma.",
      "Documentación técnica y funcional detallada (PDD, diccionarios de datos).",
      "Levantamiento y gestión de Historias de Usuario bajo metodologías ágiles.",
      "Implementación y mantenimiento de componentes reutilizables.",
      "Optimización de interfaces de usuario para mejorar la experiencia del usuario."
    ]
  }
];


export const EDUCATION: Education[] = [
  {
    institution: "Universidad Remington",
    degree: "Ingeniería de Sistemas (9no Semestre)",
    location: "Medellín, Colombia",
    period: "En proceso"
  },
  {
    institution: "Colegio Santa Leoní Aviat",
    degree: "Técnica En Preprensa Digital Para Medios Impresos",
    location: "Copacabana, Colombia",
    period: "2020"
  }
];


export const SKILLS: Skill[] = [
  { name: "Java", category: "Technical" },
  { name: "React", category: "Technical" },
  { name: "Python", category: "Technical" },
  { name: "Spring Boot", category: "Technical" },
  { name: "Git", category: "Technical" },
  { name: "SQL", category: "Technical" },
  { name: "Toma de requisitos", category: "Technical" },
  { name: "Análisis de problemas", category: "Technical" },
  { name: "Documentación", category: "Technical" },
  { name: "Figma", category: "Technical" },
  { name: "Liderazgo", category: "Soft" },
  { name: "Adaptación al cambio", category: "Soft" },
  { name: "Gestión del tiempo", category: "Soft" },
  { name: "Pensamiento crítico", category: "Soft" },
  { name: "Orientación a resultados", category: "Soft" },
  { name: "Trabajo en equipo", category: "Soft" }
];


export const SERVICES: Service[] = [
  {
    title: "Documentación de requisitos",
    description: "Levantamiento y análisis detallado de requisitos, creación de PDDs, diccionarios de datos e historias de usuario para asegurar el éxito del proyecto.",
    icon: "FileText"
  },
  {
    title: "Desarrollo Frontend",
    description: "Creación de interfaces de usuario dinámicas y responsivas utilizando React, Tailwind CSS y arquitecturas modernas.",
    icon: "Layout"
  },
  {
    title: "Desarrollo Backend",
    description: "Desarrollo de APIs funcionales y eficientes utilizando Java y Spring Boot, siguiendo buenas prácticas de programación.",
    icon: "Server"
  },
  {
    title: "Diseño UI/UX",
    description: "Prototipado y diseño de experiencias de usuario centradas en el humano utilizando Figma y herramientas de diseño digital.",
    icon: "Figma"
  }
];





