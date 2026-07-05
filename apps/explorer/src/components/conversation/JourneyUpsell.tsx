import { motion } from 'framer-motion'
import { Button } from '../Button/Button'
import './JourneyUpsell.css'

type JourneyUpsellProps = {
  reducedMotion: boolean | null
}

export function JourneyUpsell({ reducedMotion }: JourneyUpsellProps) {
  return (
    <motion.aside
      className="journey-upsell"
      aria-labelledby="journey-upsell-title"
      initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : 0.2 }}
    >
      <p className="journey-upsell__eyebrow">Continue your journey</p>
      <h2 id="journey-upsell-title" className="journey-upsell__title">
        Understanding Overthinking
      </h2>
      <p className="journey-upsell__price">$29</p>
      <p className="journey-upsell__copy">
        Go deeper with a guided journey built from the patterns you just noticed.
      </p>
      <Button type="button" disabled className="journey-upsell__button">
        Coming soon
      </Button>
    </motion.aside>
  )
}
