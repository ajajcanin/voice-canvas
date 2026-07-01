import { openai, SYSTEM_PROMPT } from '@/lib/openai'
import { ChatRequest } from '@/types'

export async function POST(request: Request) {
  const body: ChatRequest = await request.json()

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...body.messages],
    max_tokens: 200,
  })

  const message = completion.choices[0]?.message?.content ?? ''

  return Response.json({ message })
}
