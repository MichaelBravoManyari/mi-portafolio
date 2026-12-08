import type { Project } from './types'

/**
 * Tus proyectos personales. Mientras la lista esté vacía, la sección muestra un
 * estado vacío con enlace a GitHub. Ejemplo de entrada:
 *
 * {
 *   id: 'mi-app',
 *   title: 'Mi App',
 *   description: { es: 'Qué resuelve en una o dos frases.', en: 'What it solves in one or two sentences.' },
 *   category: 'android',
 *   tech: ['Kotlin', 'Jetpack Compose', 'Room'],
 *   repoUrl: 'https://github.com/tu-usuario/mi-app',
 *   demoUrl: undefined,
 *   image: '/projects/mi-app.webp',
 * },
 */
export const projects: Project[] = [
    
    {
    id: 'mi-horario-universitario',
    title: 'Mi Horario Universitario',
    description: {
        es: 'Aplicación Android diseñada para ayudar a estudiantes universitarios a organizar sus cursos, horarios de clases, profesores y eventos académicos. Permite gestionar la información académica y recibir recordatorios para mantener una mejor organización durante el ciclo universitario.',
        en: 'An Android application designed to help university students organize their courses, class schedules, professors, and academic events. It allows students to manage their academic information and receive reminders to stay organized throughout the semester.'
    },
    category: 'android',
    tech: [
        'Kotlin',
        'Jetpack Compose',
        'Material Design 3',
        'MVVM',
        'Clean Architecture',
        'Room',
        'Firebase Authentication',
        'Cloud Firestore',
        'Dagger Hilt',
        'WorkManager',
        'Coroutines'
    ],
    repoUrl: 'https://github.com/MichaelBravoManyari/University-Schedule',
    demoUrl: 'https://play.google.com/store/apps/details?id=com.studentsapps.universityschedule',
    image: '/projects/mi-horario-universitario.webp',
    }

]
