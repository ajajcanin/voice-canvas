# Voice Canvas

A voice agent that listens, thinks, and speaks back. Built with Next.js, OpenAI, and ElevenLabs.

## What it does

Speak or type a message — the app transcribes your voice, sends it to GPT-4o, and plays the response back using a custom ElevenLabs voice. The interface reflects each stage of that pipeline in real time: listening, transcribing, thinking, speaking.

## Stack

- **Next.js 16** (App Router) — framework and API route proxying
- **OpenAI GPT-4o** — chat completions
- **ElevenLabs** — text-to-speech with a custom voice
- **Web Speech API** — browser-native microphone transcription
- **Tailwind CSS** — styling
- **TanStack Query** — mutation state
- **Vitest + React Testing Library** — unit tests

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in your keys
npm run dev
```

### Environment variables

```
OPENAI_API_KEY=
ELEVENLABS_API_KEY=
ELEVENLABS_VOICE_ID=
```

API keys are never exposed to the client — all third-party calls go through Next.js route handlers.

## Development

```bash
npm run dev          # start dev server
npm run test         # watch mode
npm run test:run     # single run
npm run format       # Prettier
npm run build        # production build
```

## Project structure

```
src/
  app/
    api/chat/        # OpenAI proxy
    api/speak/       # ElevenLabs proxy
  components/
    atoms/           # Avatar, Badge, IconButton
    molecules/       # Waveform, VoiceButton, StatusIndicator, AudioPlayer, Composer, MessageBubble, EmptyState
    organisms/       # VoiceAgent, VoiceStage, TopBar, AIResponseCard
  hooks/
    useVoiceMachine  # five-state voice orchestration (idle → listening → transcribing → thinking → speaking)
  styles/            # Voice Canvas design tokens (colors, typography, spacing, motion)
```
