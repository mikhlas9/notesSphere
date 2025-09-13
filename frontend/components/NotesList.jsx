'use client'
import { useState, useEffect } from 'react'
import { api } from '../lib/api'
import { Pencil, Trash2 } from 'lucide-react'   // ✅ Import icons

export default function NotesList({ refresh, onNoteAction, user }) {
  const [notes, setNotes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [editingNote, setEditingNote] = useState(null)
  const [editData, setEditData] = useState({ title: '', content: '' })

  useEffect(() => {
    fetchNotes()
  }, [refresh])

  const fetchNotes = async () => {
    try {
      setLoading(true)
      const data = await api.getNotes()
      setNotes(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (noteId) => {
    if (!confirm('Are you sure you want to delete this note?')) return
    try {
      await api.deleteNote(noteId)
      setNotes(notes.filter(note => note._id !== noteId))
      onNoteAction()
    } catch (err) {
      setError(err.message)
    }
  }

  const startEdit = (note) => {
    setEditingNote(note._id)
    setEditData({ title: note.title || '', content: note.content || '' })
  }

  const handleUpdate = async (noteId) => {
    try {
      const updatedNote = await api.updateNote(noteId, editData)
      setNotes(notes.map(note => 
        note._id === noteId ? updatedNote : note
      ))
      setEditingNote(null)
      onNoteAction()
    } catch (err) {
      setError(err.message)
    }
  }

  const cancelEdit = () => {
    setEditingNote(null)
    setEditData({ title: '', content: '' })
  }

  if (loading) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div className="animate-pulse space-y-4">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2"></div>
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
        <div className="text-red-600">{error}</div>
      </div>
    )
  }

  if (notes.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-lg p-12 shadow-sm text-center">
        <div className="text-slate-500 text-lg mb-2">📝</div>
        <h3 className="text-lg font-medium text-slate-700 mb-2">No notes yet</h3>
        <p className="text-slate-500">Create your first note to get started!</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-slate-900">Your Notes ({notes.length})</h2>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {notes.map((note) => (
          <div key={note._id} className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
            {editingNote === note._id ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={editData.title}
                  onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent"
                  placeholder="Note title"
                />
                <textarea
                  value={editData.content}
                  onChange={(e) => setEditData({ ...editData, content: e.target.value })}
                  className="block w-full px-3 py-2 border border-gray-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-slate-800 focus:border-transparent min-h-[100px]"
                  placeholder="Note content"
                />
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleUpdate(note._id)}
                    className="px-4 py-2 bg-slate-800 text-white font-medium rounded-lg hover:bg-slate-700 cursor-pointer transition-colors duration-200"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="px-4 py-2 bg-white border border-gray-200 text-slate-700 font-medium rounded-lg hover:bg-gray-50 cursor-pointer transition-colors duration-200"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-medium text-slate-900 truncate">
                    {note.title || 'Untitled'}
                  </h3>
                  <div className="flex space-x-1 ml-2">
                    <button
                      onClick={() => startEdit(note)}
                      className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                      title="Edit"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(note._id)}
                      className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <p className="text-slate-600 text-sm mb-3 line-clamp-3">
                  {note.content || 'No content'}
                </p>
                
                <div className="text-xs text-slate-400">
                  {new Date(note.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
