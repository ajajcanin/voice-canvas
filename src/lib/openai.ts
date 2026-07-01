import OpenAI from 'openai'

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export const SYSTEM_PROMPT = `You are a helpful, concise voice assistant.
Keep responses short and conversational — they will be spoken aloud.
Avoid markdown, bullet points, or any formatting. Plain sentences only.`
