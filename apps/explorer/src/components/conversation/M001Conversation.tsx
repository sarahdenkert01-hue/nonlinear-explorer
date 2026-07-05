import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { generateAtlasFromExploration } from '../../atlas/atlasEngine'
import { buildM001Exploration } from '../../atlas/m001Exploration'
import type { MindAtlas, M001QuestionKey } from '../../atlas/types'
import { Button } from '../Button/Button'
import { EmergingThemesPreview } from './EmergingThemesPreview'
import { GuideMessage } from './GuideMessage'
import { JourneyUpsell } from './JourneyUpsell'
import { OptionList, type ChoiceOption } from './OptionList'
import { UserMessage } from './UserMessage'
import {
  AFTER_ANSWER_PAUSE_MS,
  BETWEEN_GUIDE_LINES_MS,
  GUIDE_PAUSE_MS,
  INSIGHT_PAUSE_MS,
} from '../../motion'
import './M001Conversation.css'

const QUESTION_1_OPTIONS: ChoiceOption[] = [
  { id: 'something-i-said', label: 'Something I said' },
  { id: 'something-someone-said', label: 'Something someone else said' },
  { id: 'decision-unsure', label: "A decision I wasn't sure about" },
  { id: 'something-might-happen', label: 'Something that might happen' },
  { id: 'not-sure', label: "I'm not sure" },
]

const QUESTION_2_OPTIONS: ChoiceOption[] = [
  { id: 'not-knowing', label: 'Not knowing for sure' },
  { id: 'waiting', label: 'Waiting' },
  { id: 'mistake-worry', label: 'Worrying I made a mistake' },
  { id: 'misunderstood', label: 'Feeling misunderstood' },
  { id: 'out-of-control', label: 'Feeling out of control' },
]

const QUESTION_3_OPTIONS: ChoiceOption[] = [
  { id: 'figure-it-out', label: 'Figure it out' },
  { id: 'prevent-bad', label: 'Prevent something bad' },
  { id: 'understand', label: 'Understand what happened' },
  { id: 'prepare', label: 'Prepare for what might happen' },
  { id: 'reassurance', label: 'Find reassurance' },
]

const QUESTIONS = [
  { question: 'What kept pulling your attention back?', options: QUESTION_1_OPTIONS },
  { question: 'What felt hardest about it?', options: QUESTION_2_OPTIONS },
  { question: 'What did your mind keep trying to do?', options: QUESTION_3_OPTIONS },
]

const PREAMBLES = ['Thank you.', 'That makes sense.']

type ThreadItem =
  | { id: string; type: 'guide'; lines: string[]; bullets?: string[] }
  | { id: string; type: 'user'; text: string }

type MomentAnswers = {
  attention: string | null
  hardest: string | null
  mindTrying: string | null
}

const ANSWER_KEYS: (keyof MomentAnswers)[] = ['attention', 'hardest', 'mindTrying']

function getAnswerLabels(answers: MomentAnswers): string[] {
  return ANSWER_KEYS.map((key, index) => {
    const id = answers[key]
    if (!id) return ''
    return QUESTIONS[index].options.find((option) => option.id === id)?.label ?? ''
  }).filter(Boolean)
}

function getM001ResponseLabels(answers: MomentAnswers): Record<M001QuestionKey, string> {
  return {
    attention:
      QUESTIONS[0].options.find((option) => option.id === answers.attention)?.label ?? '',
    hardest: QUESTIONS[1].options.find((option) => option.id === answers.hardest)?.label ?? '',
    mindTrying:
      QUESTIONS[2].options.find((option) => option.id === answers.mindTrying)?.label ?? '',
  }
}

let messageCounter = 0
let conversationInitialized = false

function nextMessageId(): string {
  messageCounter += 1
  return `msg-${messageCounter}`
}

export type M001Progress = {
  step: number
  total: number
}

type M001ConversationProps = {
  onProgressChange?: (progress: M001Progress) => void
}

export function M001Conversation({ onProgressChange }: M001ConversationProps) {
  const reducedMotion = useReducedMotion()
  const threadEndRef = useRef<HTMLDivElement>(null)
  const timersRef = useRef<number[]>([])

  const [messages, setMessages] = useState<ThreadItem[]>([])
  const [activeOptions, setActiveOptions] = useState<ChoiceOption[] | null>(null)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<MomentAnswers>({
    attention: null,
    hardest: null,
    mindTrying: null,
  })
  const [showReflection, setShowReflection] = useState(false)
  const [reflection, setReflection] = useState('')
  const [insightSaved, setInsightSaved] = useState(false)
  const [generatedAtlas, setGeneratedAtlas] = useState<MindAtlas | null>(null)

  const scrollToBottom = useCallback(() => {
    threadEndRef.current?.scrollIntoView({
      behavior: reducedMotion ? 'auto' : 'smooth',
      block: 'end',
    })
  }, [reducedMotion])

  const schedule = useCallback(
    (callback: () => void, delayMs: number) => {
      const delay = reducedMotion ? 0 : delayMs
      const timerId = window.setTimeout(callback, delay)
      timersRef.current.push(timerId)
    },
    [reducedMotion],
  )

  const addGuide = useCallback((lines: string[], bullets?: string[]) => {
    setMessages((prev) => [
      ...prev,
      { id: nextMessageId(), type: 'guide', lines, bullets },
    ])
  }, [])

  const addUser = useCallback((text: string) => {
    setMessages((prev) => [...prev, { id: nextMessageId(), type: 'user', text }])
  }, [])

  const showQuestion = useCallback(
    (index: number) => {
      addGuide([QUESTIONS[index].question])
      setQuestionIndex(index)
      setActiveOptions(QUESTIONS[index].options)
    },
    [addGuide],
  )

  const showInsight = useCallback(
    (currentAnswers: MomentAnswers) => {
      const bullets = getAnswerLabels(currentAnswers)

      addGuide(["Here's what I'm noticing…"])
      schedule(() => {
        addGuide(['Based on what you shared, a few themes are starting to show up.'])
        schedule(() => {
          addGuide(['You mentioned:'], bullets)
          schedule(() => {
            addGuide([
              'For many people, overthinking is not just "thinking too much."',
              "It can be the mind's way of trying to resolve something that feels unfinished, uncertain, or unresolved.",
            ])
            schedule(() => {
              addGuide([
                'If your mind could get one answer right now, what would it want to know?',
              ])
              setShowReflection(true)
            }, INSIGHT_PAUSE_MS)
          }, BETWEEN_GUIDE_LINES_MS)
        }, BETWEEN_GUIDE_LINES_MS)
      }, BETWEEN_GUIDE_LINES_MS)
    },
    [addGuide, schedule],
  )

  useEffect(() => {
    if (conversationInitialized) {
      return
    }

    conversationInitialized = true

    addGuide([
      "Let's think about the last time your mind wouldn't let something go.",
      'Not the biggest moment.',
      'Just the most recent one.',
    ])

    schedule(() => {
      showQuestion(0)
    }, GUIDE_PAUSE_MS)
  }, [addGuide, schedule, showQuestion])

  useEffect(() => {
    scrollToBottom()
  }, [messages, activeOptions, showReflection, insightSaved, generatedAtlas, scrollToBottom])

  useEffect(() => {
    const answeredCount = ANSWER_KEYS.filter((key) => answers[key] !== null).length
    let step = 1

    if (showReflection) {
      step = 5
    } else if (answeredCount >= 3) {
      step = 4
    } else {
      step = answeredCount + 1
    }

    onProgressChange?.({ step, total: 5 })
  }, [answers, showReflection, onProgressChange])

  useEffect(() => {
    return () => {
      timersRef.current.forEach((timerId) => window.clearTimeout(timerId))
    }
  }, [])

  function handleSelect(option: ChoiceOption) {
    if (activeOptions === null) {
      return
    }

    setActiveOptions(null)

    const updatedAnswers = {
      ...answers,
      [ANSWER_KEYS[questionIndex]]: option.id,
    }
    setAnswers(updatedAnswers)
    addUser(option.label)

    schedule(() => {
      if (questionIndex < QUESTIONS.length - 1) {
        addGuide([PREAMBLES[questionIndex]])
        schedule(() => {
          showQuestion(questionIndex + 1)
        }, BETWEEN_GUIDE_LINES_MS)
        return
      }

      schedule(() => {
        showInsight(updatedAnswers)
      }, INSIGHT_PAUSE_MS)
    }, AFTER_ANSWER_PAUSE_MS)
  }

  function handleSave() {
    if (!answers.attention || !answers.hardest || !answers.mindTrying) {
      return
    }

    const exploration = buildM001Exploration({
      attention: answers.attention,
      hardest: answers.hardest,
      mindTrying: answers.mindTrying,
      labels: getM001ResponseLabels(answers),
      reflection,
    })

    const atlas = generateAtlasFromExploration(exploration)
    setGeneratedAtlas(atlas)
    setInsightSaved(true)
  }

  return (
    <div className="m001-conversation">
      <div className="thread" role="log" aria-live="polite" aria-relevant="additions">
        {messages.map((message) =>
          message.type === 'guide' ? (
            <GuideMessage
              key={message.id}
              lines={message.lines}
              bullets={message.bullets}
              reducedMotion={reducedMotion}
            />
          ) : (
            <UserMessage key={message.id} text={message.text} reducedMotion={reducedMotion} />
          ),
        )}

        <AnimatePresence mode="popLayout">
          {activeOptions && (
            <OptionList
              key={`options-${questionIndex}`}
              options={activeOptions}
              onSelect={handleSelect}
              reducedMotion={reducedMotion}
            />
          )}
        </AnimatePresence>

        {showReflection && (
          <motion.div
            className="reflection-block"
            initial={{ opacity: 0, y: reducedMotion ? 0 : 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.36 }}
          >
            <textarea
              id="signature-question"
              className="reflection-block__input"
              rows={4}
              placeholder="There's no perfect answer — just write what comes to mind."
              value={reflection}
              onChange={(event) => setReflection(event.target.value)}
            />

            <div className="reflection-block__action">
              <Button onClick={handleSave} disabled={insightSaved}>
                {insightSaved ? 'Saved' : 'Save this insight →'}
              </Button>
              {insightSaved && (
                <p className="reflection-block__note" role="status">
                  Insight collected.
                </p>
              )}
            </div>

            {insightSaved && generatedAtlas && (
              <div className="atlas-preview-block">
                <EmergingThemesPreview
                  themes={generatedAtlas.themes}
                  reducedMotion={reducedMotion}
                />
                <JourneyUpsell reducedMotion={reducedMotion} />
              </div>
            )}
          </motion.div>
        )}

        <div ref={threadEndRef} className="thread__anchor" aria-hidden="true" />
      </div>
    </div>
  )
}
