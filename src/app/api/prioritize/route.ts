import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

const anthropic = new Anthropic()

export async function POST(req: NextRequest) {
  try {
    const { title, description, due_date } = await req.json()

    const today = new Date().toISOString().split('T')[0]
    const prompt = `You are a task prioritization assistant. Analyze this task and assign a priority.

Task: ${title}${description ? `\nDescription: ${description}` : ''}${due_date ? `\nDue: ${due_date}` : ''}
Today: ${today}

Reply with ONLY valid JSON (no markdown):
{"priority": "urgent"|"high"|"medium"|"low", "score": 1-100, "reasoning": "one sentence"}`

    const message = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 150,
      messages: [{ role: 'user', content: prompt }],
    })

    const text = (message.content[0] as { type: string; text: string }).text
    const result = JSON.parse(text)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Prioritization error:', error)
    return NextResponse.json({ error: 'Failed to prioritize task' }, { status: 500 })
  }
}
