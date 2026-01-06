import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import RichTextEditor from './RichTextEditor'
import './NoteDetail.css'

function NoteDetail({ notes, onUpdate, onDelete }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState([])
  const [tagInput, setTagInput] = useState('')
  const [error, setError] = useState('')

  const note = notes.find(n => n.id === parseInt(id))

  useEffect(() => {
    if (note) {
      setTitle(note.title)
      // Check if content is HTML or plain text
      setContent(note.content || '')
      setTags(note.tags || [])
    }
  }, [note])

  const handleTagInputKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault()
      addTag()
    } else if (e.key === 'Backspace' && tagInput === '' && tags.length > 0) {
      // Remove last tag on backspace when input is empty
      setTags(tags.slice(0, -1))
    }
  }

  const addTag = () => {
    let tag = tagInput.trim()
    // Remove @ if user typed it
    if (tag.startsWith('@')) {
      tag = tag.substring(1)
    }
    // Add @ prefix
    if (tag && !tags.includes(`@${tag}`)) {
      setTags([...tags, `@${tag}`])
      setTagInput('')
    }
  }

  const removeTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove))
  }

  if (!note) {
    return (
      <div className="note-detail-container">
        <div className="note-detail-card">
          <p>Note not found</p>
          <button className="btn-primary" onClick={() => navigate('/notes')}>
            Back to Notes
          </button>
        </div>
      </div>
    )
  }

  const handleSave = () => {
    setError('')

    // Strip HTML tags for validation
    const textContent = content.replace(/<[^>]*>/g, '').trim()

    if (!title.trim() && !textContent) {
      setError('Please enter a title or content')
      return
    }

    onUpdate(note.id, {
      title: title.trim() || 'Untitled',
      content: content, // Store HTML content
      createdAt: note.createdAt,
      tags: tags
    })

    setIsEditing(false)
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      onDelete(note.id)
      navigate('/notes')
    }
  }

  const handleCancel = () => {
    setTitle(note.title)
    setContent(note.content || '')
    setTags(note.tags || [])
    setTagInput('')
    setIsEditing(false)
    setError('')
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Check if content is HTML
  const isHTML = (str) => {
    return /<[a-z][\s\S]*>/i.test(str)
  }

  return (
    <div className="note-detail-container">
      <div className="note-detail-card">
        <div className="note-detail-header">
          <button
            className="btn-back"
            onClick={() => navigate('/notes')}
          >
            ← Back
          </button>
          <div className="header-actions">
            {!isEditing ? (
              <>
                <button
                  className="btn-edit"
                  onClick={() => setIsEditing(true)}
                >
                  Edit
                </button>
                <button className="btn-delete" onClick={handleDelete}>
                  Delete
                </button>
              </>
            ) : (
              <>
                <button className="btn-cancel" onClick={handleCancel}>
                  Cancel
                </button>
                <button className="btn-save" onClick={handleSave}>
                  Save
                </button>
              </>
            )}
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <div className="note-detail-content">
          {isEditing ? (
            <>
              <div className="form-group">
                <label htmlFor="edit-title">Title</label>
                <input
                  type="text"
                  id="edit-title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="title-input"
                />
              </div>
              <div className="form-group">
                <label htmlFor="edit-content">Content</label>
                <RichTextEditor
                  value={content}
                  onChange={setContent}
                  placeholder="Write your note here... Use the toolbar above to format your text!"
                />
              </div>
              <div className="form-group">
                <label htmlFor="edit-tags">Tags (e.g., @finance, @work)</label>
                <div className="tags-input-container">
                  <div className="tags-display">
                    {tags.map((tag, index) => (
                      <span key={index} className="tag-chip">
                        {tag}
                        <button
                          type="button"
                          className="tag-remove"
                          onClick={() => removeTag(tag)}
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                  <input
                    type="text"
                    id="edit-tags"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagInputKeyDown}
                    onBlur={addTag}
                    placeholder="Type tag and press Enter or comma (e.g., @finance)"
                    className="tag-input"
                  />
                </div>
                <small className="tag-hint">Type a tag and press Enter or comma to add it</small>
              </div>
            </>
          ) : (
            <>
              <h1 className="note-title">{note.title}</h1>
              {note.tags && note.tags.length > 0 && (
                <div className="note-tags-display">
                  {note.tags.map((tag, index) => (
                    <span key={index} className="note-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
              <div className="note-meta">
                <span>Created: {formatDate(note.createdAt)}</span>
                {note.updatedAt !== note.createdAt && (
                  <span>Updated: {formatDate(note.updatedAt)}</span>
                )}
              </div>
              <div 
                className="note-body"
                dangerouslySetInnerHTML={{ 
                  __html: note.content || '<p>No content</p>' 
                }}
              />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default NoteDetail
