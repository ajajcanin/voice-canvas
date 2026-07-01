export type Role = 'user' | 'assistant'

export type VoiceState = 'idle' | 'listening' | 'transcribing' | 'thinking' | 'speaking'

export interface Message {
  id: string
  role: Role
  content: string
  time: string
  audioUrl?: string
}

export interface ChatRequest {
  messages: { role: Role; content: string }[]
}

export interface ChatResponse {
  message: string
}
