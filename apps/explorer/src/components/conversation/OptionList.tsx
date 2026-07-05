import { motion } from 'framer-motion'
import { calmEase, getStaggerDelay } from '../../motion'
import './OptionList.css'

export type ChoiceOption = {
  id: string
  label: string
}

type OptionListProps = {
  options: ChoiceOption[]
  onSelect: (option: ChoiceOption) => void
  reducedMotion: boolean | null
}

export function OptionList({ options, onSelect, reducedMotion }: OptionListProps) {
  return (
    <motion.div
      className="option-list-wrap"
      initial={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reducedMotion ? 0 : 4 }}
      transition={{ duration: reducedMotion ? 0 : 0.32, ease: calmEase }}
    >
      <ul className="option-list" role="list">
        {options.map((option, index) => (
          <motion.li
            key={option.id}
            initial={{ opacity: 0, y: reducedMotion ? 0 : 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.3,
              delay: getStaggerDelay(index, reducedMotion),
              ease: calmEase,
            }}
          >
            <motion.button
              type="button"
              className="option-button"
              onClick={() => onSelect(option)}
              whileHover={
                reducedMotion
                  ? undefined
                  : {
                      y: -1,
                      boxShadow: '0 4px 16px rgba(120, 100, 160, 0.12)',
                    }
              }
              whileTap={reducedMotion ? undefined : { scale: 0.995 }}
              transition={{ duration: 0.2, ease: calmEase }}
            >
              {option.label}
            </motion.button>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )
}
