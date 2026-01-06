import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './NotesList.css'

function NotesList({ notes, onLogout }) {
  const [filterDate, setFilterDate] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [filterTag, setFilterTag] = useState('')
  const navigate = useNavigate()

  // Get all unique tags from notes
  const allTags = Array.from(
    new Set(
      notes
        .flatMap(note => note.tags || [])
        .filter(tag => tag && tag.trim())
    )
  ).sort()

  const filteredNotes = notes.filter(note => {
    // Filter by date
    if (filterDate) {
      const noteDate = new Date(note.createdAt).toISOString().split('T')[0]
      if (noteDate !== filterDate) {
        return false
      }
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim()
      const title = (note.title || '').toLowerCase()
      // Strip HTML tags from content for searching
      const content = note.content
        ? note.content.replace(/<[^>]*>/g, '').toLowerCase()
        : ''
      
      if (!title.includes(query) && !content.includes(query)) {
        return false
      }
    }

    // Filter by tag
    if (filterTag) {
      const noteTags = note.tags || []
      if (!noteTags.includes(filterTag)) {
        return false
      }
    }

    return true
  })

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleNoteClick = (noteId) => {
    navigate(`/notes/${noteId}`)
  }

  return (
    <div className="notes-list-container">
      <header className="notes-header">
        <div className="header-content">
          <h1>My Notes</h1>
          <div className="header-actions">
            <button
              className="btn-primary"
              onClick={() => navigate('/notes/new')}
            >
              + New Note
            </button>
            <button className="btn-secondary" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="notes-main">
        <div className="filter-section">
          <label htmlFor="search-input">Search:</label>
          <input
            type="text"
            id="search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search notes by title or content..."
            className="search-input"
          />
          {searchQuery && (
            <button
              className="btn-clear-filter"
              onClick={() => setSearchQuery('')}
            >
              Clear Search
            </button>
          )}
          <label htmlFor="date-filter">Filter by Date:</label>
          <input
            type="date"
            id="date-filter"
            value={filterDate}
            onChange={(e) => setFilterDate(e.target.value)}
            className="date-filter-input"
          />
          {filterDate && (
            <button
              className="btn-clear-filter"
              onClick={() => setFilterDate('')}
            >
              Clear Date
            </button>
          )}
          <label htmlFor="tag-filter">Filter by Tag:</label>
          <select
            id="tag-filter"
            value={filterTag}
            onChange={(e) => setFilterTag(e.target.value)}
            className="tag-filter-select"
          >
            <option value="">All Tags</option>
            {allTags.map(tag => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
          {filterTag && (
            <button
              className="btn-clear-filter"
              onClick={() => setFilterTag('')}
            >
              Clear Tag
            </button>
          )}
        </div>

        <div className="notes-grid">
          {filteredNotes.length === 0 ? (
            <div className="empty-state">
              <p>
                {searchQuery || filterDate || filterTag
                  ? 'No notes found matching your search criteria'
                  : 'No notes yet. Create your first note!'}
              </p>
              {!searchQuery && !filterDate && !filterTag && (
                <button
                  className="btn-primary"
                  onClick={() => navigate('/notes/new')}
                >
                  Create Note
                </button>
              )}
            </div>
          ) : (
            filteredNotes.map((note) => (
              <div
                key={note.id}
                className="note-card"
                onClick={() => handleNoteClick(note.id)}
              >
                <div className="note-card-header">
                  <h3>{note.title || 'Untitled'}</h3>
                </div>
                <div className="note-card-content">
                  <p>
                    {(() => {
                      // Strip HTML tags for preview
                      const textContent = note.content
                        ? note.content.replace(/<[^>]*>/g, '').trim()
                        : ''
                      return textContent.length > 150
                        ? `${textContent.substring(0, 150)}...`
                        : textContent || 'No content'
                    })()}
                  </p>
                </div>
                <div className="note-card-footer">
                  <div className="note-tags">
                    {note.tags && note.tags.length > 0 && (
                      <div className="tags-container">
                        {note.tags.map((tag, index) => (
                          <span key={index} className="note-tag">
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="note-dates">
                    {note.updatedAt !== note.createdAt ? (
                      <>
                        <span className="note-date">Created: {formatDate(note.createdAt)}</span>
                        <span className="note-date">Updated: {formatDate(note.updatedAt)}</span>
                      </>
                    ) : (
                      <span className="note-date">{formatDate(note.createdAt)}</span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  )
}

export default NotesList
