import { motion } from 'framer-motion'
import { getThemeStrengthLabel, rankThemeStrength } from '../../atlas/m001Exploration'
import type { Theme } from '../../atlas/types'
import './EmergingThemesPreview.css'

type EmergingThemesPreviewProps = {
  themes: Theme[]
  reducedMotion: boolean | null
}

export function EmergingThemesPreview({ themes, reducedMotion }: EmergingThemesPreviewProps) {
  const previewThemes = [...themes]
    .sort((left, right) => rankThemeStrength(right.strength) - rankThemeStrength(left.strength))
    .slice(0, 3)

  if (previewThemes.length === 0) {
    return null
  }

  return (
    <motion.section
      className="emerging-themes"
      aria-labelledby="emerging-themes-title"
      initial={{ opacity: 0, y: reducedMotion ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : 0.12 }}
    >
      <h2 id="emerging-themes-title" className="emerging-themes__title">
        Your emerging themes
      </h2>

      <ul className="emerging-themes__list">
        {previewThemes.map((theme) => (
          <li key={theme.id} className="emerging-themes__item">
            <div className="emerging-themes__item-header">
              <h3 className="emerging-themes__name">{theme.name}</h3>
              <span className="emerging-themes__strength">
                {getThemeStrengthLabel(theme.strength)}
              </span>
            </div>
            <p className="emerging-themes__description">{theme.description}</p>
          </li>
        ))}
      </ul>

      <p className="emerging-themes__disclaimer">
        These are not labels or diagnoses — just patterns from what you shared.
      </p>
    </motion.section>
  )
}
