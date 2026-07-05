import './SidebarExhibit.css'

type SidebarExhibitProps = {
  exhibitTitle: string
  progressStep: number
  totalSteps: number
}

export function SidebarExhibit({ exhibitTitle, progressStep, totalSteps }: SidebarExhibitProps) {
  return (
    <div className="sidebar-exhibit">
      <div className="sidebar-exhibit__top">
        <p className="sidebar-exhibit__brand">NONLINEAR MINDS</p>
        <span className="sidebar-exhibit__spark" aria-hidden="true">
          ✦
        </span>
      </div>

      <div className="sidebar-exhibit__meta">
        <p className="sidebar-exhibit__eyebrow">Current Exhibit</p>
        <h1 className="sidebar-exhibit__title">{exhibitTitle}</h1>
      </div>

      <nav className="sidebar-exhibit__progress" aria-label="Exhibit progress">
        <ol className="progress-rail">
          {Array.from({ length: totalSteps }, (_, index) => {
            const stepNumber = index + 1
            const isActive = stepNumber === progressStep
            const isComplete = stepNumber < progressStep

            return (
              <li key={stepNumber} className="progress-rail__item">
                <span
                  className={[
                    'progress-rail__dot',
                    isActive ? 'progress-rail__dot--active' : '',
                    isComplete ? 'progress-rail__dot--complete' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  aria-current={isActive ? 'step' : undefined}
                />
              </li>
            )
          })}
        </ol>
      </nav>

      <div className="sidebar-exhibit__footer">
        <p className="sidebar-exhibit__note">This is your space. Take your time.</p>
        <button type="button" className="sidebar-exhibit__pause" disabled>
          <span aria-hidden="true">⏸</span>
          Pause &amp; Return
        </button>
      </div>
    </div>
  )
}
