import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import NotesList from './components/NotesList'
import NoteDetail from './components/NoteDetail'
import CreateNote from './components/CreateNote'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [notes, setNotes] = useState([])

  // Check if user is logged in (for demo purposes, using localStorage)
  useEffect(() => {
    const authStatus = localStorage.getItem('isAuthenticated')
    if (authStatus === 'true') {
      setIsAuthenticated(true)
    }
    
    // Load sample notes from localStorage
    const savedNotes = localStorage.getItem('notes')
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    } else {
      // Initialize with sample notes
      const sampleNotes = [
        {
          id: 1,
          title: 'Welcome to Notes App',
          content: '<p>This is your first note with <strong>rich text editing</strong> capabilities!</p><p>You can:</p><ul><li>Use <em>italic</em> and <strong>bold</strong> text</li><li>Add <span style="color: rgb(102, 126, 234);">colors</span> to your text</li><li>Create bullet points and numbered lists</li><li>Add headings and format your content</li></ul><p>Try editing this note to see all the formatting options available!</p>',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          tags: []
        }
      ]
      setNotes(sampleNotes)
      localStorage.setItem('notes', JSON.stringify(sampleNotes))
    }
  }, [])

  const handleLogin = () => {
    setIsAuthenticated(true)
    localStorage.setItem('isAuthenticated', 'true')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('isAuthenticated')
  }

  const addNote = (note) => {
    const newNote = {
      ...note,
      id: Date.now(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: note.tags || []
    }
    const updatedNotes = [newNote, ...notes]
    setNotes(updatedNotes)
    localStorage.setItem('notes', JSON.stringify(updatedNotes))
  }

  const updateNote = (id, updatedNote) => {
    const updatedNotes = notes.map(note =>
      note.id === id
        ? { ...updatedNote, id, updatedAt: new Date().toISOString(), tags: updatedNote.tags || [] }
        : note
    )
    setNotes(updatedNotes)
    localStorage.setItem('notes', JSON.stringify(updatedNotes))
  }

  const deleteNote = (id) => {
    const updatedNotes = notes.filter(note => note.id !== id)
    setNotes(updatedNotes)
    localStorage.setItem('notes', JSON.stringify(updatedNotes))
  }

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route
            path="/login"
            element={
              isAuthenticated ? (
                <Navigate to="/notes" replace />
              ) : (
                <Login onLogin={handleLogin} />
              )
            }
          />
          <Route
            path="/notes"
            element={
              isAuthenticated ? (
                <NotesList notes={notes} onLogout={handleLogout} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/notes/new"
            element={
              isAuthenticated ? (
                <CreateNote onSave={addNote} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/notes/:id"
            element={
              isAuthenticated ? (
                <NoteDetail
                  notes={notes}
                  onUpdate={updateNote}
                  onDelete={deleteNote}
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
          <Route
            path="/"
            element={
              <Navigate to={isAuthenticated ? '/notes' : '/login'} replace />
            }
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
