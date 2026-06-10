import pool, { initDb } from '@/app/lib/db'
import { createNote } from '@/app/actions'
import { RowDataPacket } from 'mysql2'
import NoteCard from '@/app/ui/NoteCard'

interface Note extends RowDataPacket {
  id: number
  title: string
  content: string
  created_at: string
}

async function getNotes(): Promise<Note[]> {
  await initDb()
  const [rows] = await pool.execute<Note[]>('SELECT * FROM notes ORDER BY created_at DESC')
  return rows
}

export default async function Home() {
  const notes = await getNotes()

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-zinc-800 dark:text-zinc-100 mb-8">Notes</h1>

        <form
          action={createNote}
          className="bg-white dark:bg-zinc-800 rounded-xl shadow p-6 mb-8 flex flex-col gap-4"
        >
          <input
            name="title"
            placeholder="Title"
            required
            className="border border-zinc-200 dark:border-zinc-700 rounded-lg px-4 py-2 text-zinc-800 dark:text-zinc-100 bg-zinc-50 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <textarea
            name="content"
            placeholder="Write your note..."
            required
            rows={4}
            className="border border-zinc-200 dark:border-zinc-700 rounded-lg px-4 py-2 text-zinc-800 dark:text-zinc-100 bg-zinc-50 dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
          <button
            type="submit"
            className="self-end bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg px-6 py-2 transition-colors"
          >
            Add Note
          </button>
        </form>

        <div className="flex flex-col gap-4">
          {notes.length === 0 && (
            <p className="text-center text-zinc-400 py-8">No notes yet. Create one above!</p>
          )}
          {notes.map((note) => (
            <NoteCard key={note.id} note={note} />
          ))}
        </div>
      </div>
    </div>
  )
}
