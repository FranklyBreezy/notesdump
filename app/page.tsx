"use client"

import { useEffect, useState } from "react"
import { getNotes, saveNotes } from "@/lib/storage"
import { Note } from "@/.next/types/notes"
import { v4 as uuid } from "uuid"

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([])

  useEffect(() => {
    setNotes(getNotes())
  }, [])

  useEffect(() => {
    saveNotes(notes)
  }, [notes])

  function addNote() {
    setNotes([
      ...notes,
      {
        id: uuid(),
        content: "",
        color: "bg-yellow-200",
      },
    ])
  }

  function updateNote(id: string, content: string) {
    setNotes(notes.map(n => n.id === id ? { ...n, content } : n))
  }

  function deleteNote(id: string) {
    setNotes(notes.filter(n => n.id !== id))
  }

  return (
    <main className="min-h-screen bg-zinc-100 p-6">
      <button
        onClick={addNote}
        className="mb-6 rounded bg-black px-4 py-2 text-white"
      >
        + New Note
      </button>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {notes.map(note => (
          <div
            key={note.id}
            className={`p-4 rounded shadow ${note.color}`}
          >
            <textarea
              value={note.content}
              onChange={e => updateNote(note.id, e.target.value)}
              className="w-full h-32 resize-none bg-transparent outline-none"
              placeholder="Write something..."
            />

            <button
              onClick={() => deleteNote(note.id)}
              className="mt-2 text-sm text-red-600"
            >
              delete
            </button>
          </div>
        ))}
      </div>
    </main>
  )
}
