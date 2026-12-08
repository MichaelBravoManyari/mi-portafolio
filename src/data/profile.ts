import type { Profile } from './types'

// TODO: reemplaza los valores marcados con TODO por tus datos reales.
export const profile: Profile = {
  name: 'Michael Bravo Manyari', // TODO
  role: { es: 'Desarrollador Android', en: 'Android Developer' },
  tagline: {
    es: 'Construyo aplicaciones Android con Kotlin y Jetpack Compose, y los servicios backend y web que las acompañan.',
    en: 'I build Android apps with Kotlin and Jetpack Compose, plus the backend services and web apps around them.',
  },
  about: {
    es: [
      'Soy desarrollador de software enfocado en Android. Trabajo con Kotlin, Jetpack Compose y una arquitectura MVVM con Clean Architecture para que las apps sean fáciles de probar y de mantener.',
      'También desarrollo APIs con Node.js y Express e interfaces web con React. Ahora mismo estoy profundizando en TypeScript y Tailwind CSS; este portafolio es parte de esa práctica.',
    ],
    en: [
      'I am a software developer focused on Android. I work with Kotlin, Jetpack Compose and an MVVM + Clean Architecture setup so apps stay easy to test and maintain.',
      'I also build APIs with Node.js and Express and web interfaces with React. I am currently going deeper into TypeScript and Tailwind CSS; this portfolio is part of that practice.',
    ],
  },
  mainStack: ['Kotlin', 'Jetpack Compose', 'Node.js', 'React'],
  email: 'bravomanyarimichael@gmail.com', // TODO
  location: { es: 'Lima, Perú', en: 'Lima, Peru'}, // TODO opcional: { es: 'Ciudad, País', en: 'City, Country' }
  available: true,
  resumeUrl: undefined, // TODO opcional: coloca cv.pdf en /public y usa '/cv.pdf'
}
