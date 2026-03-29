export type Priority = 'urgent' | 'high' | 'medium' | 'low'

export interface Task {
  id: string
  title: string
  description: string | null
  priority: Priority | null
  ai_priority_score: number | null
  ai_reasoning: string | null
  due_date: string | null
  completed: boolean
  created_at: string
  updated_at: string
}

export interface CreateTaskInput {
  title: string
  description?: string
  due_date?: string
}
