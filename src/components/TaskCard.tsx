'use client'

import { useState } from 'react'
import { Task } from '@/types/task'

const PRIORITY_CONFIG = {
  urgent: {
    label: 'Urgent',
    badge: 'bg-red-100 text-red-700',
    border: 'border-red-200',
    check: 'border-red-400 hover:bg-red-50',
  },
  high: {
    label: 'High',
    badge: 'bg-orange-100 text-orange-700',
    border: 'border-orange-200',
    check: 'border-orange-400 hover:bg-orange-50',
  },
  medium: {
    label: 'Medium',
    badge: 'bg-yellow-100 text-yellow-700',
    border: 'border-yellow-200',
    check: 'border-yellow-400 hover:bg-yellow-50',
  },
  low: {
    label: 'Low',
    badge: 'bg-green-100 text-green-700',
    border: 'border-green-200',
    check: 'border-green-400 hover:bg-green-50',
  },
}

interface Props {
  task: Task
  onToggle: (id: string, completed: boolean) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export default function TaskCard({ task, onToggle, onDelete }: Props) {
  const [showReasoning, setShowReasoning] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const cfg = task.priority ? PRIORITY_CONFIG[task.priority] : null

  const handleDelete = async () => {
    setDeleting(true)
    await onDelete(task.id)
  }

  const formatDue = (dateStr: string) => {
    const due = new Date(dateStr + 'T00:00:00')
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const diff = Math.round((due.getTime() - today.getTime()) / 86400000)
    if (diff === 0) return 'Today'
    if (diff === 1) return 'Tomorrow'
    if (diff === -1) return 'Yesterday'
    if (diff < 0) return `${Math.abs(diff)}d overdue`
    if (diff < 7) return `In ${diff}d`
    return due.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  }

  const isOverdue =
    task.due_date && !task.completed &&
    new Date(task.due_date + 'T00:00:00') < new Date(new Date().setHours(0, 0, 0, 0))

  return (
    <div
      className={`bg-white rounded-xl border ${
        cfg ? cfg.border : 'border-gray-200'
      } p-4 transition-opacity ${
        deleting ? 'opacity-40' : task.completed ? 'opacity-60' : 'opacity-100'
      }`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task.id, task.completed)}
          className={`mt-0.5 w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${
            task.completed
              ? 'bg-indigo-600 border-indigo-600'
              : cfg ? cfg.check : 'border-gray-300 hover:border-indigo-400'
          }`}
          aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {task.completed && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          )}
        </button>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <span className={`text-sm font-medium ${
              task.completed ? 'line-through text-gray-400' : 'text-gray-800'
            }`}>
              {task.title}
            </span>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              {cfg && (
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cfg.badge}`}>
                  {cfg.label}
                </span>
              )}
              <button
                onClick={handleDelete}
                disabled={deleting}
                className="text-gray-300 hover:text-red-400 transition-colors"
                aria-label="Delete task"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {task.description && (
            <p className="text-xs text-gray-500 mt-0.5">{task.description}</p>
          )}

          <div className="flex items-center gap-3 mt-1.5">
            {task.due_date && (
              <span className={`text-xs font-medium ${
                isOverdue ? 'text-red-500' : 'text-gray-400'
              }`}>
                {isOverdue ? '⚠ ' : ''}{formatDue(task.due_date)}
              </span>
            )}
            {task.ai_reasoning && (
              <button
                onClick={() => setShowReasoning(v => !v)}
                className="text-xs text-indigo-400 hover:text-indigo-600 transition-colors"
              >
                {showReasoning ? 'Hide reasoning' : 'Why this priority?'}
              </button>
            )}
          </div>

          {showReasoning && task.ai_reasoning && (
            <div className="mt-2 text-xs text-indigo-700 bg-indigo-50 rounded-lg px-3 py-2">
              ✦ {task.ai_reasoning}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
