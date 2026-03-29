'use client'

import { useState, FormEvent } from 'react'
import { CreateTaskInput } from '@/types/task'

interface Props {
  onAdd: (input: CreateTaskInput) => Promise<void>
}

export default function AddTaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [loading, setLoading] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim()) return
    setLoading(true)
    await onAdd({
      title: title.trim(),
      description: description.trim() || undefined,
      due_date: dueDate || undefined,
    })
    setTitle('')
    setDescription('')
    setDueDate('')
    setExpanded(false)
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
      <div className="flex gap-3 items-center">
        <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex-shrink-0" />
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          onFocus={() => setExpanded(true)}
          placeholder="Add a task..."
          className="flex-1 text-gray-800 placeholder-gray-400 outline-none text-base bg-transparent"
          disabled={loading}
        />
        {loading && (
          <span className="text-xs text-indigo-500 font-medium animate-pulse">AI prioritizing...</span>
        )}
      </div>

      {expanded && (
        <div className="mt-3 pl-8 space-y-2">
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Add description (optional)"
            className="w-full text-sm text-gray-600 placeholder-gray-400 outline-none resize-none bg-transparent"
            rows={2}
          />
          <div className="flex items-center justify-between pt-1 border-t border-gray-100">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400">Due</span>
              <input
                type="date"
                value={dueDate}
                onChange={e => setDueDate(e.target.value)}
                className="text-xs text-gray-600 outline-none border border-gray-200 rounded px-2 py-1"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => { setExpanded(false); setDescription(''); setDueDate('') }}
                className="text-xs text-gray-400 hover:text-gray-600 px-3 py-1.5 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!title.trim() || loading}
                className="text-xs bg-indigo-600 text-white px-4 py-1.5 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
              >
                Add Task
              </button>
            </div>
          </div>
        </div>
      )}
    </form>
  )
}
