'use server'

import { revalidatePath } from 'next/cache'
import pool, { initDb } from '@/app/lib/db'

export async function createNote(formData: FormData) {
  const title = (formData.get('title') as string).trim()
  const content = (formData.get('content') as string).trim()
  if (!title || !content) return

  await initDb()
  await pool.execute('INSERT INTO notes (title, content) VALUES (?, ?)', [title, content])
  revalidatePath('/')
}

export async function deleteNote(formData: FormData) {
  const id = formData.get('id')
  if (!id) return

  await pool.execute('DELETE FROM notes WHERE id = ?', [id])
  revalidatePath('/')
}

export async function updateNote(formData: FormData) {
  const id = formData.get('id')
  const title = (formData.get('title') as string).trim()
  const content = (formData.get('content') as string).trim()
  if (!id || !title || !content) return

  await pool.execute('UPDATE notes SET title = ?, content = ? WHERE id = ?', [title, content, id])
  revalidatePath('/')
}
