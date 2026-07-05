export type ThemeCategory =
  | 'uncertainty'
  | 'processing'
  | 'relational'
  | 'self_expectation'
  | 'reassurance'

export type ThemeStrength = 'emerging' | 'present' | 'frequent' | 'strong_theme'

export type ConnectionStrength = 'possible' | 'noticed' | 'recurring' | 'strong_connection'

export type Evidence = {
  id: string
  sourceMomentId: string
  sourceQuestionKey: string
  answerId: string
  answerLabel: string
  reflection?: string
  observedAt: string
}

export type Theme = {
  id: string
  name: string
  description: string
  category: ThemeCategory
  strength: ThemeStrength
  evidence: Evidence[]
}

export type ThemeConnection = {
  id: string
  fromThemeId: string
  toThemeId: string
  strength: ConnectionStrength
  note?: string
}

export type Insight = {
  id: string
  momentId: string
  summary: string
  reflection?: string
  themeIds: string[]
  createdAt: string
}

export type Exploration = {
  id: string
  momentId: string
  title: string
  responses: Record<string, string>
  responseLabels: Record<string, string>
  reflection?: string
  completedAt: string
}

export type Journey = {
  id: string
  explorations: Exploration[]
  insights: Insight[]
  startedAt: string
  updatedAt: string
}

export type MindAtlas = {
  version: string
  journey: Journey
  themes: Theme[]
  connections: ThemeConnection[]
  updatedAt: string
}

export type ThemeId =
  | 'need-for-certainty'
  | 'conversation-replay'
  | 'meaning-making'
  | 'perfectionism-pressure'
  | 'seeking-reassurance'

export type M001QuestionKey = 'attention' | 'hardest' | 'mindTrying'

export type M001Responses = Record<M001QuestionKey, string>
