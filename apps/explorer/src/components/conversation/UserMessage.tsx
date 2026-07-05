import { motion } from 'framer-motion'
import { getMessageTransition, getMessageVariants } from '../../motion'
import './UserMessage.css'

type UserMessageProps = {
  text: string
  reducedMotion: boolean | null
}

export function UserMessage({ text, reducedMotion }: UserMessageProps) {
  return (
    <motion.div
      className="user-message"
      variants={getMessageVariants(reducedMotion)}
      initial="initial"
      animate="animate"
      transition={getMessageTransition(reducedMotion)}
    >
      <div className="user-message__bubble">{text}</div>
    </motion.div>
  )
}
