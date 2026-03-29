'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Task, CreateTaskInput } from '@/types/task'
import AddTaskForm from '@/components/AddTaskForm'
import TaskCard from '@/components/TaskCard'

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'active' | 'all' | 'completed'>('active')

  const fetchTasks = async () => {
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('ai_priority_score', { ascending: false, nullsFirst: false })
      .order('created_at', { ascending: false })

    if (!error && data) setTasks(data)
    setLoading(false)
  }

  useEffect(() => { fetchTasks() }, [])

  const addTask = async (input: CreateTaskInput) => {
    let priority = null
    let ai_priority_score = null
    let ai_reasoning = null

    try {
      const res = await fetch('/api/prioritize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      })
      const ai = await res.json()
      priority = ai.priority
      ai_priority_score = ai.score
      ai_reasoning = ai.reasoning
    } catch (e) {
      console.error('AI prioritization failed:', e)
    }

    const { data, error } = await supabase
      .from('tasks')
      .insert([{ ...input, priority, ai_priority_score, ai_reasoning }])
      .select()
      .single()

    if (!error && data) {
      setTasks(prev =>
        [data, ...prev].sort((a, b) => (b.ai_priority_score ?? 0) - (a.ai_priority_score ?? 0))
      )
    }
  }

  const toggleComplete = async (id: string, completed: boolean) => {
    const { error } = await supabase
      .from('tasks')
      .update({ completed: !completed, updated_at: new Date().toISOString() })
      .eq('id', id)

    if (!error)
      setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTask = async (id: string) => {
    const { error } = await supabase.from('tasks').delete().eq('id', id)
    if (!error) setTasks(prev => prev.filter(t => t.id !== id))
  }

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const activeTasks = tasks.filter(t => !t.completed)
  const urgentCount = activeTasks.filter(t => t.priority === 'urgent').length

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Tasky</h1>
          <p className="text-gray-500 mt-1">
            {activeTasks.length} task{activeTasks.length !== 1 ? 's' : ''} remaining
            {urgentCount > 0 && (
              <span className="ml-2 text-red-500 font-medium">· {urgentCount} urgent</span>
            )}
          </p>
        </div>

        <AddTaskForm onAdd={addTask} />

        <div className="flex gap-1 mt-8 mb-4 bg-gray-100 p-1 rounded-lg w-fit">
          {(['active', 'all', 'completed'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${
                filter === f
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12 text-gray-400">Loading tasks...</div>
        ) : filteredTasks.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            {filter === 'active' ? 'No active tasks. Add one above!' : 'No tasks here.'}
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTasks.map(task => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={toggleComplete}
                onDelete={deleteTask}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
