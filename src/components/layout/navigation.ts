import type { Dictionary } from '../../i18n/types'

export const SECTION_IDS = ['about', 'skills', 'projects', 'services', 'contact'] as const
export type SectionId = (typeof SECTION_IDS)[number]

export const navLabel = (dict: Dictionary, id: SectionId) => dict.nav[id]
