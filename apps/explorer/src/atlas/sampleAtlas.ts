import {
  addThemeEvidence,
  buildConnectionsFromThemes,
  createEvidence,
  generateAtlasFromExploration,
} from './atlasEngine'
import { THEME_CATALOG } from './themeMap'
import type { Exploration, Insight, Journey, MindAtlas, Theme, ThemeId } from './types'

export const sampleM001Exploration: Exploration = {
  id: 'exploration-m001-sample',
  momentId: 'M001',
  title: 'Understanding Overthinking',
  responses: {
    attention: 'decision-unsure',
    hardest: 'not-knowing',
    mindTrying: 'figure-it-out',
  },
  responseLabels: {
    attention: "A decision I wasn't sure about",
    hardest: 'Not knowing for sure',
    mindTrying: 'Figure it out',
  },
  reflection: 'What if I chose the wrong path?',
  completedAt: '2026-07-04T16:00:00.000Z',
}

function buildThemeFromCatalog(themeId: ThemeId, evidenceInputs: Parameters<typeof createEvidence>[0][]): Theme {
  const definition = THEME_CATALOG[themeId]
  let theme: Theme = {
    id: definition.id,
    name: definition.name,
    description: definition.description,
    category: definition.category,
    strength: 'emerging',
    evidence: [],
  }

  for (const input of evidenceInputs) {
    theme = addThemeEvidence(theme, createEvidence(input))
  }

  return theme
}

const sampleEvidenceBase = {
  sourceMomentId: 'M001',
  observedAt: sampleM001Exploration.completedAt,
  reflection: sampleM001Exploration.reflection,
}

const sampleThemes: Theme[] = [
  buildThemeFromCatalog('need-for-certainty', [
    {
      ...sampleEvidenceBase,
      sourceQuestionKey: 'attention',
      answerId: 'decision-unsure',
      answerLabel: "A decision I wasn't sure about",
    },
    {
      ...sampleEvidenceBase,
      sourceQuestionKey: 'hardest',
      answerId: 'not-knowing',
      answerLabel: 'Not knowing for sure',
    },
    {
      ...sampleEvidenceBase,
      sourceQuestionKey: 'mindTrying',
      answerId: 'figure-it-out',
      answerLabel: 'Figure it out',
    },
  ]),
  buildThemeFromCatalog('conversation-replay', [
    {
      ...sampleEvidenceBase,
      sourceQuestionKey: 'attention',
      answerId: 'something-someone-said',
      answerLabel: 'Something someone else said',
    },
    {
      ...sampleEvidenceBase,
      sourceQuestionKey: 'mindTrying',
      answerId: 'understand',
      answerLabel: 'Understand what happened',
    },
  ]),
  buildThemeFromCatalog('meaning-making', [
    {
      ...sampleEvidenceBase,
      sourceQuestionKey: 'hardest',
      answerId: 'misunderstood',
      answerLabel: 'Feeling misunderstood',
    },
    {
      ...sampleEvidenceBase,
      sourceQuestionKey: 'mindTrying',
      answerId: 'figure-it-out',
      answerLabel: 'Figure it out',
    },
  ]),
  buildThemeFromCatalog('perfectionism-pressure', [
    {
      ...sampleEvidenceBase,
      sourceQuestionKey: 'hardest',
      answerId: 'mistake-worry',
      answerLabel: 'Worrying I made a mistake',
    },
  ]),
  buildThemeFromCatalog('seeking-reassurance', [
    {
      ...sampleEvidenceBase,
      sourceQuestionKey: 'mindTrying',
      answerId: 'reassurance',
      answerLabel: 'Find reassurance',
    },
  ]),
]

const sampleInsight: Insight = {
  id: 'insight-m001-sample',
  momentId: 'M001',
  summary: 'Based on what you shared, a few themes are starting to show up.',
  reflection: sampleM001Exploration.reflection,
  themeIds: sampleThemes.map((theme) => theme.id),
  createdAt: sampleM001Exploration.completedAt,
}

const sampleJourney: Journey = {
  id: 'journey-sample',
  explorations: [sampleM001Exploration],
  insights: [sampleInsight],
  startedAt: sampleM001Exploration.completedAt,
  updatedAt: sampleM001Exploration.completedAt,
}

export const sampleAtlas: MindAtlas = {
  version: '1.0.0',
  journey: sampleJourney,
  themes: sampleThemes,
  connections: buildConnectionsFromThemes(sampleThemes),
  updatedAt: sampleM001Exploration.completedAt,
}

/** Atlas generated only from the primary M001 exploration path (subset of themes). */
export const sampleAtlasFromExploration: MindAtlas =
  generateAtlasFromExploration(sampleM001Exploration)
