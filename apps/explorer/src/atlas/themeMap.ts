import type { M001QuestionKey, ThemeCategory, ThemeId } from './types'

export type ThemeDefinition = {
  id: ThemeId
  name: string
  description: string
  category: ThemeCategory
}

export const THEME_CATALOG: Record<ThemeId, ThemeDefinition> = {
  'need-for-certainty': {
    id: 'need-for-certainty',
    name: 'Need for Certainty',
    description:
      'A pattern of looking for clarity when something still feels open or unresolved.',
    category: 'uncertainty',
  },
  'conversation-replay': {
    id: 'conversation-replay',
    name: 'Conversation Replay',
    description:
      'Moments when words, exchanges, or interactions keep returning to your attention.',
    category: 'relational',
  },
  'meaning-making': {
    id: 'meaning-making',
    name: 'Meaning Making',
    description:
      'An effort to understand what happened and make sense of an experience.',
    category: 'processing',
  },
  'perfectionism-pressure': {
    id: 'perfectionism-pressure',
    name: 'Perfectionism Pressure',
    description:
      'A focus on whether something was done correctly or could have been handled better.',
    category: 'self_expectation',
  },
  'seeking-reassurance': {
    id: 'seeking-reassurance',
    name: 'Seeking Reassurance',
    description:
      'A pull toward comfort, confirmation, or relief when something feels unsettled.',
    category: 'reassurance',
  },
}

export const M001_QUESTION_KEYS: M001QuestionKey[] = ['attention', 'hardest', 'mindTrying']

/**
 * Maps M001 answer option IDs to one or more theme IDs.
 * Keys use the option `id` values from M001Conversation.
 */
export const answerThemeMap: Record<string, ThemeId[]> = {
  // Question 1 — What kept pulling your attention back?
  'something-i-said': ['conversation-replay', 'meaning-making'],
  'something-someone-said': ['conversation-replay', 'meaning-making'],
  'decision-unsure': ['need-for-certainty'],
  'something-might-happen': ['need-for-certainty'],
  'not-sure': ['need-for-certainty'],

  // Question 2 — What felt hardest about it?
  'not-knowing': ['need-for-certainty'],
  waiting: ['need-for-certainty'],
  'mistake-worry': ['perfectionism-pressure'],
  misunderstood: ['conversation-replay', 'meaning-making'],
  'out-of-control': ['need-for-certainty'],

  // Question 3 — What did your mind keep trying to do?
  'figure-it-out': ['meaning-making', 'need-for-certainty'],
  'prevent-bad': ['need-for-certainty', 'perfectionism-pressure'],
  understand: ['meaning-making', 'conversation-replay'],
  prepare: ['need-for-certainty'],
  reassurance: ['seeking-reassurance'],
}

export const M001_ANSWER_LABELS: Record<string, string> = {
  'something-i-said': 'Something I said',
  'something-someone-said': 'Something someone else said',
  'decision-unsure': "A decision I wasn't sure about",
  'something-might-happen': 'Something that might happen',
  'not-sure': "I'm not sure",
  'not-knowing': 'Not knowing for sure',
  waiting: 'Waiting',
  'mistake-worry': 'Worrying I made a mistake',
  misunderstood: 'Feeling misunderstood',
  'out-of-control': 'Feeling out of control',
  'figure-it-out': 'Figure it out',
  'prevent-bad': 'Prevent something bad',
  understand: 'Understand what happened',
  prepare: 'Prepare for what might happen',
  reassurance: 'Find reassurance',
}

export const THEME_CONNECTION_NOTES: Record<string, string> = {
  'need-for-certainty|seeking-reassurance':
    'These themes sometimes show up together when something feels unresolved.',
  'need-for-certainty|meaning-making':
    'A search for clarity can overlap with trying to make sense of an experience.',
  'need-for-certainty|perfectionism-pressure':
    'Uncertainty about outcomes can sit alongside worry about getting things right.',
  'conversation-replay|meaning-making':
    'Revisiting an exchange can be part of trying to understand what it meant.',
  'conversation-replay|seeking-reassurance':
    'Returning to a conversation may be connected to looking for reassurance.',
  'meaning-making|seeking-reassurance':
    'Making sense of something can be paired with wanting confirmation or relief.',
  'perfectionism-pressure|seeking-reassurance':
    'Pressure to get things right can appear alongside a need for reassurance.',
}

export function getConnectionNote(fromThemeId: ThemeId, toThemeId: ThemeId): string | undefined {
  const key = `${fromThemeId}|${toThemeId}`
  const reverseKey = `${toThemeId}|${fromThemeId}`

  return THEME_CONNECTION_NOTES[key] ?? THEME_CONNECTION_NOTES[reverseKey]
}

export function getThemesForAnswer(answerId: string): ThemeId[] {
  return answerThemeMap[answerId] ?? []
}
