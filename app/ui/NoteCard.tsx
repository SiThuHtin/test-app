'use client'

import { useState } from 'react'
import { deleteNote, updateNote } from '@/app/actions'

interface Note {
  id: number
  title: string
  content: string
  created_at: string
}

export default function NoteCard({ note }: { note: Note }) {
  const [editing, setEditing] = useState(false)

  async function handleUpdate(formData: FormData) {
    await updateNote(formData)
    setEditing(false)
  }

  if (editing) {
    return (
      <div className="bg-white dark:bg-zinc-800 rounded-xl shadow p-6 flex flex-col gap-3">
        <form action={handleUpdate} className="flex flex-col gap-3">
          <input type="hidden" name="id" value={note.id} />
          <input
            name="title"
            defaultValue={note.title}
            required
            className="border border-zinc-200 dark:border-zinc-700 rounded-lg px-4 py-2 text-zinc-800 dark:text-zinc-100 bg-zinc-50 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500 font-semibold text-lg"
          />
          <textarea
            name="content"
            defaultValue={note.content}
            required
            rows={4}
            className="border border-zinc-200 dark:border-zinc-700 rounded-lg px-4 py-2 text-zinc-800 dark:text-zinc-100 bg-zinc-50 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
          <div className="flex gap-2 self-end">
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300 text-sm font-medium px-4 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-6 py-2 text-sm transition-colors"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-zinc-800 rounded-xl shadow p-6 flex flex-col gap-2">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">{note.title}</h2>
        <div className="flex gap-3 shrink-0">
          <button
            onClick={() => setEditing(true)}
            className="text-zinc-400 hover:text-blue-500 transition-colors text-sm font-medium"
          >
            Edit
          </button>
          <form action={deleteNote}>
            <input type="hidden" name="id" value={note.id} />
            <button
              type="submit"
              className="text-zinc-400 hover:text-red-500 transition-colors text-sm font-medium"
            >
              Delete
            </button>
          </form>
        </div>
      </div>
      <p className="text-zinc-600 dark:text-zinc-300 whitespace-pre-wrap">{note.content}</p>
      <span className="text-xs text-zinc-400 mt-1" suppressHydrationWarning>
        {new Date(note.created_at).toLocaleString()}
      </span>
    </div>
  )
}
