import type { SkillGroup } from './types'

// Ajusta los niveles si alguno no refleja tu experiencia real.
export const skillGroups: SkillGroup[] = [
  {
    id: 'android',
    title: { es: 'Android', en: 'Android' },
    skills: [
      { name: 'Kotlin', level: 'mastered' },
      { name: 'Jetpack Compose', level: 'mastered' },
      { name: 'Android SDK', level: 'mastered' },
      { name: 'MVVM', level: 'mastered' },
      { name: 'Clean Architecture', level: 'using' },
      { name: 'Room', level: 'using' },
      { name: 'Firebase', level: 'using' },
    ],
  },
  {
    id: 'backend',
    title: { es: 'Backend', en: 'Backend' },
    skills: [
      { name: 'Node.js', level: 'using' },
      { name: 'Express', level: 'using' },
      { name: 'JavaScript', level: 'using' },
      { name: 'TypeScript', level: 'learning' },
    ],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend', en: 'Frontend' },
    skills: [
      { name: 'HTML', level: 'using' },
      { name: 'CSS', level: 'using' },
      { name: 'JavaScript', level: 'using' },
      { name: 'React', level: 'using' },
      { name: 'TypeScript', level: 'learning' },
      { name: 'Tailwind CSS', level: 'learning' },
    ],
  },
  {
    id: 'tools',
    title: { es: 'Herramientas', en: 'Tools' },
    skills: [
      { name: 'Git', level: 'using' },
      { name: 'GitHub', level: 'using' },
      { name: 'Android Studio', level: 'mastered' },
      { name: 'VS Code', level: 'using' },
      { name: 'Docker', level: 'using' },
    ],
  },
]
