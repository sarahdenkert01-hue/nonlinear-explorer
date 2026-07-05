import type { ReactNode } from 'react'
import './DreamMuseumLayout.css'

type DreamMuseumLayoutProps = {
  sidebar: ReactNode
  panel: ReactNode
}

const STARS = Array.from({ length: 24 }, (_, index) => ({
  id: index,
  top: `${8 + ((index * 17) % 84)}%`,
  left: `${4 + ((index * 23) % 92)}%`,
  size: index % 3 === 0 ? 'star--md' : 'star--sm',
  delay: `${(index % 7) * 0.8}s`,
}))

export function DreamMuseumLayout({ sidebar, panel }: DreamMuseumLayoutProps) {
  return (
    <div className="museum">
      <div className="museum__sky" aria-hidden="true">
        <div className="museum__cloud museum__cloud--one" />
        <div className="museum__cloud museum__cloud--two" />
        <div className="museum__cloud museum__cloud--three" />
        <div className="museum__moon" />
      </div>

      <div className="museum__particles" aria-hidden="true">
        {STARS.map((star) => (
          <span
            key={star.id}
            className={`museum__star ${star.size}`}
            style={{
              top: star.top,
              left: star.left,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      <div className="museum__frame">
        <aside className="museum__sidebar">{sidebar}</aside>

        <main className="museum__main">{panel}</main>

        <aside className="museum__accent" aria-hidden="true">
          <div className="exhibit-orb">
            <div className="exhibit-orb__sphere">
              <div className="exhibit-orb__mist" />
            </div>
            <p className="exhibit-orb__label">Exhibit 001</p>
          </div>
        </aside>
      </div>
    </div>
  )
}
