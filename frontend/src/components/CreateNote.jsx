import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RichTextEditor from './RichTextEditor'
import './CreateNote.css'

function CreateNote({ onSave }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState([])
  const [tagInput, setTagInput] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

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

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // Strip HTML tags for validation
    const textContent = content.replace(/<[^>]*>/g, '').trim()
    
    if (!title.trim() && !textContent) {
      setError('Please enter a title or content')
      return
    }

    onSave({
      title: title.trim() || 'Untitled',
      content: content, // Store HTML content
      tags: tags
    })

    navigate('/notes')
  }

  const handleCancel = () => {
    navigate('/notes')
  }

  return (
    <div className="create-note-container">
      <div className="create-note-card">
        <div className="create-note-header">
          <h1>Create New Note</h1>
        </div>

        <form onSubmit={handleSubmit} className="create-note-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter note title"
              className="title-input"
            />
          </div>

          <div className="form-group">
            <label htmlFor="content">Content</label>
            <RichTextEditor
              value={content}
              onChange={setContent}
              placeholder="Write your note here... Use the toolbar above to format your text!"
            />
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags (e.g., @finance, @work)</label>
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
                id="tags"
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

          <div className="form-actions">
            <button type="button" className="btn-cancel" onClick={handleCancel}>
              Cancel
            </button>
            <button type="submit" className="btn-save">
              Save Note
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateNote
