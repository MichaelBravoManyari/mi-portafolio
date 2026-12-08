import type { Service } from './types'

export const services: Service[] = [
  {
    id: 'mobile',
    icon: 'smartphone',
    title: { es: 'Aplicaciones Android', en: 'Android apps' },
    description: {
      es: 'Apps nativas con Kotlin y Jetpack Compose: interfaz, persistencia local con Room, autenticación y datos en Firebase, y una arquitectura preparada para crecer.',
      en: 'Native apps with Kotlin and Jetpack Compose: UI, local storage with Room, Firebase auth and data, and an architecture ready to grow.',
    },
    stack: ['Kotlin', 'Jetpack Compose', 'Room', 'Firebase'],
  },
  {
    id: 'web',
    icon: 'globe',
    title: { es: 'Aplicaciones web', en: 'Web apps' },
    description: {
      es: 'Sitios e interfaces web responsive con React: landing pages, paneles y portafolios rápidos y accesibles.',
      en: 'Responsive websites and interfaces with React: landing pages, dashboards and fast, accessible portfolios.',
    },
    stack: ['React', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'backend',
    icon: 'server',
    title: { es: 'APIs y backend', en: 'APIs and backend' },
    description: {
      es: 'APIs REST con Node.js y Express para conectar tu app móvil o web con sus datos, listas para desplegar con Docker.',
      en: 'REST APIs with Node.js and Express that connect your mobile or web app to its data, ready to ship with Docker.',
    },
    stack: ['Node.js', 'Express', 'Docker'],
  },
]
