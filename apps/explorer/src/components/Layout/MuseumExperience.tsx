import { useState } from 'react'
import { ConversationPanel } from './ConversationPanel'
import { DreamMuseumLayout } from './DreamMuseumLayout'
import { M001Conversation, type M001Progress } from '../conversation/M001Conversation'
import { SidebarExhibit } from './SidebarExhibit'

export function MuseumExperience() {
  const [progress, setProgress] = useState<M001Progress>({ step: 1, total: 5 })

  return (
    <DreamMuseumLayout
      sidebar={
        <SidebarExhibit
          exhibitTitle="Understanding Overthinking"
          progressStep={progress.step}
          totalSteps={progress.total}
        />
      }
      panel={
        <ConversationPanel>
          <M001Conversation onProgressChange={setProgress} />
        </ConversationPanel>
      }
    />
  )
}
