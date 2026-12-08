import type { Dictionary } from './types'

export const en: Dictionary = {
  meta: {
    title: 'Portfolio · Android Developer',
    description:
      'Software developer: Android apps with Kotlin and Jetpack Compose, backend with Node.js and frontend with React.',
  },
  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    changeLanguage: 'Change language',
    opensInNewTab: '(opens in a new tab)',
  },
  nav: {
    about: 'Profile',
    skills: 'Skills',
    projects: 'Quests',
    services: 'Services',
    contact: 'Contact',
  },
  hero: {
    classLabel: 'Class',
    stackLabel: 'Main stack',
    statusLabel: 'Status',
    locationLabel: 'Base',
    available: 'Open to jobs and projects',
    unavailable: 'Not available right now',
    ctaProjects: 'See projects',
    ctaContact: 'Get in touch',
    downloadCv: 'Download CV',
  },
  about: {
    title: 'Player profile',
    subtitle: 'Who I am and how I work.',
  },
  skills: {
    title: 'Skills',
    subtitle: 'Technologies I use, with an honest level for each one.',
    levels: { mastered: 'Proficient', using: 'In use', learning: 'Learning' },
    legend: 'Level',
  },
  projects: {
    title: 'Completed quests',
    subtitle: 'Personal projects: what they solve and what they are built with.',
    filterLabel: 'Filter projects by area',
    filters: { all: 'All', android: 'Android', backend: 'Backend', frontend: 'Frontend' },
    code: 'Code',
    demo: 'Demo',
    emptyTitle: 'Quests are loading',
    emptyBody: 'My projects will be listed here soon. In the meantime, you can browse my code on GitHub.',
    emptyCta: 'Visit GitHub',
    emptyFilter: 'No projects in this area yet.',
  },
  services: {
    title: 'Services',
    subtitle: 'What I can build for your team or business.',
  },
  contact: {
    title: 'Contact',
    subtitle: 'Have a role or a project in mind? Send me a message and I will get back to you soon.',
    sendEmail: 'Send email',
    copyEmail: 'Copy email',
    copied: 'Email copied',
    copyFailed: 'Could not copy. Please select the email manually.',
    elsewhere: 'You can also find me on',
  },
  footer: {
    builtWith: 'Built with React, TypeScript and Tailwind CSS.',
    backToTop: 'Back to top',
  },
}
