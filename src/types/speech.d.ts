// Web Speech API — not yet in TypeScript's lib.dom.d.ts

interface SpeechRecognitionAlternative {
  readonly confidence: number
  readonly transcript: string
}

interface SpeechRecognitionResult {
  readonly isFinal: boolean
  readonly length: number
  item(index: number): SpeechRecognitionAlternative
  [index: number]: SpeechRecognitionAlternative
}

interface SpeechRecognitionResultList {
  readonly length: number
  item(index: number): SpeechRecognitionResult
  [index: number]: SpeechRecognitionResult
}

interface SpeechRecognitionEvent extends Event {
  readonly resultIndex: number
  readonly results: SpeechRecognitionResultList
}

interface SpeechRecognitionErrorEvent extends Event {
  readonly error: string
  readonly message: string
}

interface SpeechRecognition extends EventTarget {
  continuous: boolean
  grammars: unknown
  interimResults: boolean
  lang: string
  maxAlternatives: number
  onaudioend: ((ev: Event) => unknown) | null
  onaudiostart: ((ev: Event) => unknown) | null
  onend: ((ev: Event) => unknown) | null
  onerror: ((ev: SpeechRecognitionErrorEvent) => unknown) | null
  onnomatch: ((ev: SpeechRecognitionEvent) => unknown) | null
  onresult: ((ev: SpeechRecognitionEvent) => unknown) | null
  onsoundend: ((ev: Event) => unknown) | null
  onsoundstart: ((ev: Event) => unknown) | null
  onspeechend: ((ev: Event) => unknown) | null
  onspeechstart: ((ev: Event) => unknown) | null
  onstart: ((ev: Event) => unknown) | null
  abort(): void
  start(): void
  stop(): void
}

declare var SpeechRecognition: {
  new (): SpeechRecognition
  prototype: SpeechRecognition
}

interface Window {
  SpeechRecognition: typeof SpeechRecognition
  webkitSpeechRecognition: typeof SpeechRecognition
}
