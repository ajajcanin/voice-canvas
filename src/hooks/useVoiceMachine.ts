'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import type { Message, VoiceState, ChatRequest, ChatResponse } from '@/types'

function nowTime() {
  const d = new Date()
  return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`
}

export function useVoiceMachine() {
  const [voiceState, setVoiceStateImpl] = useState<VoiceState>('idle')
  const [messages, setMessages] = useState<Message[]>([])

  // Refs so stable callbacks can read latest values without re-creation
  const stateRef = useRef<VoiceState>('idle')
  const messagesRef = useRef<Message[]>([])
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const audioUrlsRef = useRef<string[]>([])

  function setVoiceState(s: VoiceState) {
    stateRef.current = s
    setVoiceStateImpl(s)
  }

  function appendMessage(msg: Message) {
    const next = [...messagesRef.current, msg]
    messagesRef.current = next
    setMessages(next)
  }

  const { mutateAsync: doChat } = useMutation({
    mutationFn: async (history: ChatRequest['messages']): Promise<string> => {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      })
      if (!res.ok) throw new Error('Chat request failed')
      const data: ChatResponse = await res.json()
      return data.message
    },
  })

  const { mutateAsync: doSpeak } = useMutation({
    mutationFn: async (text: string): Promise<string> => {
      const res = await fetch('/api/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      })
      if (!res.ok) throw new Error('Speak request failed')
      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      audioUrlsRef.current.push(url)
      return url
    },
  })

  // Store latest mutation fns in refs so stable callbacks can always call the current version
  const doChatRef = useRef(doChat)
  const doSpeakRef = useRef(doSpeak)
  doChatRef.current = doChat
  doSpeakRef.current = doSpeak

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const respond = useCallback(async (userText: string) => {
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content: userText,
      time: nowTime(),
    }
    appendMessage(userMsg)
    setVoiceState('thinking')

    const history = messagesRef.current.map((m) => ({ role: m.role, content: m.content }))

    try {
      const assistantText = await doChatRef.current(history)
      setVoiceState('speaking')

      let audioUrl: string | undefined
      try {
        audioUrl = await doSpeakRef.current(assistantText)
      } catch {
        // TTS failed — continue with text-only reply, state goes idle below
      }

      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: assistantText,
        time: nowTime(),
        audioUrl,
      }
      appendMessage(assistantMsg)

      // If no audio, go idle immediately; otherwise AudioPlayer onEnded will call onSpeakEnded
      if (!audioUrl) setVoiceState('idle')
    } catch {
      setVoiceState('idle')
    }
  }, []) // stable — uses doChatRef/doSpeakRef to avoid stale closures

  const onSpeakEnded = useCallback(() => setVoiceState('idle'), [])

  const startVoice = useCallback(() => {
    if (stateRef.current !== 'idle') {
      recognitionRef.current?.stop()
      setVoiceState('idle')
      return
    }

    const SR =
      typeof window !== 'undefined' && (window.SpeechRecognition || window.webkitSpeechRecognition)
    if (!SR) return

    const rec = new SR()
    rec.continuous = false
    rec.interimResults = false
    rec.lang = 'en-US'
    recognitionRef.current = rec
    setVoiceState('listening')

    rec.onresult = (e: SpeechRecognitionEvent) => {
      const transcript = e.results[0][0].transcript.trim()
      if (transcript) {
        setVoiceState('transcribing')
        setTimeout(() => respond(transcript), 300)
      }
    }

    rec.onerror = () => setVoiceState('idle')
    rec.onend = () => {
      if (stateRef.current === 'listening') setVoiceState('idle')
    }

    rec.start()
  }, [respond])

  const sendText = useCallback(
    (text: string) => {
      if (stateRef.current === 'thinking' || stateRef.current === 'speaking') return
      respond(text)
    },
    [respond]
  )

  const reset = useCallback(() => {
    recognitionRef.current?.stop()
    setVoiceState('idle')
    messagesRef.current = []
    setMessages([])
    audioUrlsRef.current.forEach((url) => URL.revokeObjectURL(url))
    audioUrlsRef.current = []
  }, [])

  // Start false (matches server) then detect on client after hydration
  const [hasSpeechRecognition, setHasSpeechRecognition] = useState(false)
  useEffect(() => {
    setHasSpeechRecognition(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition))
  }, [])

  // Spacebar push-to-talk
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault()
        startVoice()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [startVoice])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      recognitionRef.current?.stop()
      audioUrlsRef.current.forEach((url) => URL.revokeObjectURL(url))
    }
  }, [])

  return {
    state: voiceState,
    messages,
    sendText,
    startVoice,
    reset,
    hasSpeechRecognition,
    onSpeakEnded,
  }
}
