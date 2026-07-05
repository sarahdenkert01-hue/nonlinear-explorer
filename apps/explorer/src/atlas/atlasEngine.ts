import { M001_QUESTION_KEYS, THEME_CATALOG, getConnectionNote, getThemesForAnswer } from './themeMap'
import type {
  ConnectionStrength,
  Evidence,
  Exploration,
  Insight,
  Journey,
  MindAtlas,
  Theme,
  ThemeConnection,
  ThemeId,
  ThemeStrength,
} from './types'

let idCounter = 0

function nextId(prefix: string): string {
  idCounter += 1
  return `${prefix}-${idCounter}`
}

export function createEvidence(input: {
  sourceMomentId: string
  sourceQuestionKey: string
  answerId: string
  answerLabel: string
  reflection?: string
  observedAt?: string
}): Evidence {
  return {
    id: nextId('evidence'),
    sourceMomentId: input.sourceMomentId,
    sourceQuestionKey: input.sourceQuestionKey,
    answerId: input.answerId,
    answerLabel: input.answerLabel,
    reflection: input.reflection,
    observedAt: input.observedAt ?? new Date().toISOString(),
  }
}

export function updateThemeStrength(evidenceCount: number): ThemeStrength {
  if (evidenceCount >= 4) {
    return 'strong_theme'
  }

  if (evidenceCount >= 3) {
    return 'frequent'
  }

  if (evidenceCount >= 2) {
    return 'present'
  }

  return 'emerging'
}

export function addThemeEvidence(theme: Theme, evidence: Evidence): Theme {
  const evidenceList = [...theme.evidence, evidence]

  return {
    ...theme,
    evidence: evidenceList,
    strength: updateThemeStrength(evidenceList.length),
  }
}

function createTheme(themeId: ThemeId): Theme {
  const definition = THEME_CATALOG[themeId]

  return {
    id: definition.id,
    name: definition.name,
    description: definition.description,
    category: definition.category,
    strength: 'emerging',
    evidence: [],
  }
}

export function buildThemesFromResponses(exploration: Exploration): Theme[] {
  const themeMap = new Map<string, Theme>()

  for (const questionKey of M001_QUESTION_KEYS) {
    const answerId = exploration.responses[questionKey]

    if (!answerId) {
      continue
    }

    const answerLabel =
      exploration.responseLabels[questionKey] ?? exploration.responses[questionKey]

    const themeIds = getThemesForAnswer(answerId)

    for (const themeId of themeIds) {
      const evidence = createEvidence({
        sourceMomentId: exploration.momentId,
        sourceQuestionKey: questionKey,
        answerId,
        answerLabel,
        reflection: exploration.reflection,
        observedAt: exploration.completedAt,
      })

      const existingTheme = themeMap.get(themeId)

      if (existingTheme) {
        themeMap.set(themeId, addThemeEvidence(existingTheme, evidence))
      } else {
        themeMap.set(themeId, addThemeEvidence(createTheme(themeId), evidence))
      }
    }
  }

  return Array.from(themeMap.values()).sort((left, right) => left.name.localeCompare(right.name))
}

function connectionStrengthFromThemes(
  left: Theme,
  right: Theme,
): ConnectionStrength {
  const strengthRank: Record<ThemeStrength, number> = {
    emerging: 1,
    present: 2,
    frequent: 3,
    strong_theme: 4,
  }

  const sharedScore = Math.min(strengthRank[left.strength], strengthRank[right.strength])

  if (sharedScore >= 4) {
    return 'strong_connection'
  }

  if (sharedScore >= 3) {
    return 'recurring'
  }

  if (sharedScore >= 2) {
    return 'noticed'
  }

  return 'possible'
}

function normalizeConnectionPair(
  fromThemeId: ThemeId,
  toThemeId: ThemeId,
): [ThemeId, ThemeId] {
  return fromThemeId < toThemeId
    ? [fromThemeId, toThemeId]
    : [toThemeId, fromThemeId]
}

export function buildConnectionsFromThemes(themes: Theme[]): ThemeConnection[] {
  const connections: ThemeConnection[] = []

  for (let index = 0; index < themes.length; index += 1) {
    for (let innerIndex = index + 1; innerIndex < themes.length; innerIndex += 1) {
      const leftTheme = themes[index]
      const rightTheme = themes[innerIndex]
      const [fromThemeId, toThemeId] = normalizeConnectionPair(
        leftTheme.id as ThemeId,
        rightTheme.id as ThemeId,
      )

      connections.push({
        id: nextId('connection'),
        fromThemeId,
        toThemeId,
        strength: connectionStrengthFromThemes(leftTheme, rightTheme),
        note: getConnectionNote(fromThemeId, toThemeId),
      })
    }
  }

  return connections
}

function buildInsight(exploration: Exploration, themes: Theme[]): Insight {
  return {
    id: nextId('insight'),
    momentId: exploration.momentId,
    summary:
      'Based on what you shared, a few themes are starting to show up in this exploration.',
    reflection: exploration.reflection,
    themeIds: themes.map((theme) => theme.id),
    createdAt: exploration.completedAt,
  }
}

function buildJourney(exploration: Exploration, insight: Insight): Journey {
  return {
    id: nextId('journey'),
    explorations: [exploration],
    insights: [insight],
    startedAt: exploration.completedAt,
    updatedAt: exploration.completedAt,
  }
}

export function generateAtlasFromExploration(exploration: Exploration): MindAtlas {
  const themes = buildThemesFromResponses(exploration)
  const connections = buildConnectionsFromThemes(themes)
  const insight = buildInsight(exploration, themes)

  return {
    version: '1.0.0',
    journey: buildJourney(exploration, insight),
    themes,
    connections,
    updatedAt: exploration.completedAt,
  }
}

export function mergeThemes(existingThemes: Theme[], newThemes: Theme[]): Theme[] {
  const merged = new Map<string, Theme>()

  for (const theme of existingThemes) {
    merged.set(theme.id, theme)
  }

  for (const theme of newThemes) {
    const current = merged.get(theme.id)

    if (!current) {
      merged.set(theme.id, theme)
      continue
    }

    let updatedTheme = current

    for (const evidence of theme.evidence) {
      updatedTheme = addThemeEvidence(updatedTheme, evidence)
    }

    merged.set(theme.id, updatedTheme)
  }

  return Array.from(merged.values()).sort((left, right) => left.name.localeCompare(right.name))
}
