import { Note } from "@/.next/types/notes";

const KEY = "pasteithere-notes"

export function getNotes(): Note[] {
    if (typeof window === "undefined") return []
    return JSON.parse(localStorage.getItem(KEY) || "[]")
}

export function saveNotes(notes: Note[]){
    localStorage.setItem(KEY, JSON.stringify(notes))
} 