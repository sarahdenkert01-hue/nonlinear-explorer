import type { ReactNode } from 'react'
import './ConversationPanel.css'

type ConversationPanelProps = {
  children: ReactNode
}

export function ConversationPanel({ children }: ConversationPanelProps) {
  return (
    <section className="conversation-panel" aria-label="Exhibit conversation">
      <div className="conversation-panel__inner">{children}</div>
      <footer className="conversation-panel__footer">
        <p>There are no right or wrong answers here.</p>
        <span className="conversation-panel__heart" aria-hidden="true">
          ♡
        </span>
      </footer>
    </section>
  )
}
