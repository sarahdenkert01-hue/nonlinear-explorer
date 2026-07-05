import type { Exploration, M001QuestionKey, ThemeStrength } from './types'

export const THEME_STRENGTH_LABELS: Record<ThemeStrength, string> = {
  emerging: 'Emerging',
  present: 'Present',
  frequent: 'Frequent',
  strong_theme: 'Strong theme',
}

const STRENGTH_RANK: Record<ThemeStrength, number> = {
  emerging: 1,
  present: 2,
  frequent: 3,
  strong_theme: 4,
}

export function getThemeStrengthLabel(strength: ThemeStrength): string {
  return THEME_STRENGTH_LABELS[strength]
}

export function rankThemeStrength(strength: ThemeStrength): number {
  return STRENGTH_RANK[strength]
}

export type M001AnswerInput = {
  attention: string
  hardest: string
  mindTrying: string
  labels: Record<M001QuestionKey, string>
  reflection?: string
}

export function buildM001Exploration(input: M001AnswerInput): Exploration {
  return {
    id: `exploration-m001-${Date.now()}`,
    momentId: 'M001',
    title: 'Understanding Overthinking',
    responses: {
      attention: input.attention,
      hardest: input.hardest,
      mindTrying: input.mindTrying,
    },
    responseLabels: input.labels,
    reflection: input.reflection?.trim() || undefined,
    completedAt: new Date().toISOString(),
  }
}
