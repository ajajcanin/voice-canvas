'use client'

import { useEffect, useRef } from 'react'
import { useVoiceMachine } from '@/hooks/useVoiceMachine'
import { TopBar } from '@/components/organisms/TopBar'
import { VoiceStage } from '@/components/organisms/VoiceStage'
import { VoiceButton } from '@/components/molecules/VoiceButton'
import { AIResponseCard } from '@/components/organisms/AIResponseCard'
import { MessageBubble } from '@/components/molecules/MessageBubble'
import { EmptyState } from '@/components/molecules/EmptyState'

export function VoiceAgent() {
  const { state, messages, sendText, startVoice, reset, hasSpeechRecognition, onSpeakEnded } =
    useVoiceMachine()
  const scrollRef = useRef<HTMLDivElement>(null)
  const empty = messages.length === 0

  useEffect(() => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages, state])

  const title = empty ? 'New conversation' : messages[0].content.slice(0, 48)

  return (
    <div className="flex flex-col min-w-0 h-full">
      <TopBar state={state} onReset={reset} title={title} />

      <div ref={scrollRef} className="flex-1 overflow-y-auto flex flex-col min-h-0">
        {empty ? (
          <div className="flex-1 flex items-center justify-center p-6">
            <EmptyState title="What's on your mind?" description="Speak or type — I'll reply out loud.">
              <div className="mt-[30px] flex justify-center mb-4">
                <VoiceButton state={state} size="lg" onClick={startVoice} disabled={!hasSpeechRecognition} />
              </div>
            </EmptyState>
          </div>
        ) : (
          <div className="w-full max-w-2xl mx-auto px-6 py-9 pb-7 flex flex-col gap-[30px]">
            {messages.map((m) =>
              m.role === 'user' ? (
                <MessageBubble key={m.id} time={m.time}>
                  {m.content}
                </MessageBubble>
              ) : (
                <AIResponseCard
                  key={m.id}
                  text={m.content}
                  audioUrl={m.audioUrl}
                  time={m.time}
                  onSpeakEnded={onSpeakEnded}
                />
              ),
            )}
            {state === 'thinking' && (
              <div className="flex gap-[5px] py-0.5">
                {[0, 160, 320].map((delay) => (
                  <span
                    key={delay}
                    className="size-[7px] rounded-full bg-[var(--text-tertiary)] animate-[bounce-dot_1.2s_ease-in-out_infinite]"
                    style={{ animationDelay: `${delay}ms` }}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <VoiceStage state={state} onSend={sendText} onMic={startVoice} hasMic={hasSpeechRecognition} />
    </div>
  )
}
