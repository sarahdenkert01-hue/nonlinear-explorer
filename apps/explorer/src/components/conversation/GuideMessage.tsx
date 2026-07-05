import { motion } from 'framer-motion'
import { getMessageTransition, getMessageVariants } from '../../motion'
import './GuideMessage.css'

type GuideMessageProps = {
  lines: string[]
  bullets?: string[]
  reducedMotion: boolean | null
}

export function GuideMessage({ lines, bullets, reducedMotion }: GuideMessageProps) {
  return (
    <motion.div
      className="guide-message"
      variants={getMessageVariants(reducedMotion)}
      initial="initial"
      animate="animate"
      transition={getMessageTransition(reducedMotion)}
    >
      <span className="guide-message__spark" aria-hidden="true">
        ✦
      </span>
      <div className="guide-message__bubble">
        {lines.map((line, index) => (
          <p key={index} className="guide-message__line">
            {line}
          </p>
        ))}

        {bullets && bullets.length > 0 && (
          <ul className="guide-message__list">
            {bullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  )
}
