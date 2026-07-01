import { elevenlabs, DEFAULT_VOICE_ID, VOICE_SETTINGS } from '@/lib/elevenlabs'

export async function POST(request: Request) {
  const { text }: { text: string } = await request.json()

  const stream = await elevenlabs.textToSpeech.convert(DEFAULT_VOICE_ID, {
    text,
    modelId: 'eleven_turbo_v2_5',
    voiceSettings: VOICE_SETTINGS,
    outputFormat: 'mp3_44100_128',
  })

  return new Response(stream as ReadableStream, {
    headers: { 'Content-Type': 'audio/mpeg' },
  })
}
