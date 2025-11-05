import React, { useState } from 'react'
import './NoteCard.css'

const NoteCard = ({ 
  note, 
  onSelect, 
  onTogglePin, 
  onToggleArchive, 
  onMoveToTrash, 
  onRestoreFromTrash, 
  onDeletePermanently,
  activeFilter 
}) => {
  const [showActions, setShowActions] = useState(false)

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content
    return content.substring(0, maxLength) + '...'
  }

  return (
    <div 
      className={`note-card ${note.isPinned ? 'pinned' : ''}`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="note-header">
        <h3 className="note-title" onClick={() => onSelect(note)}>
          {note.title}
        </h3>
        {note.isPinned && (
          <div className="pin-indicator">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16 12V4a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v8H6a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h2v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6h2a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1h-2z"/>
            </svg>
          </div>
        )}
      </div>

      <div className="note-content" onClick={() => onSelect(note)}>
        <p>{truncateContent(note.content)}</p>
      </div>

      {note.tags && note.tags.length > 0 && (
        <div className="note-tags">
          {note.tags.map(tag => (
            <span key={tag} className="tag">{tag}</span>
          ))}
        </div>
      )}

      <div className="note-footer">
        <span className="note-date">{formatDate(note.updatedAt)}</span>
        
        <div className={`note-actions ${showActions ? 'visible' : ''}`}>
          {activeFilter === 'trash' ? (
            <>
              <button
                className="action-btn restore"
                onClick={() => onRestoreFromTrash(note.id)}
                title="Restore"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="1 4 1 10 7 10"></polyline>
                  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
                </svg>
              </button>
              <button
                className="action-btn delete"
                onClick={() => onDeletePermanently(note.id)}
                title="Delete Permanently"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3,6 5,6 21,6"></polyline>
                  <path d="m19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
                </svg>
              </button>
            </>
          ) : (
            <>
              <button
                className={`action-btn pin ${note.isPinned ? 'active' : ''}`}
                onClick={() => onTogglePin(note.id)}
                title={note.isPinned ? 'Unpin' : 'Pin'}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill={note.isPinned ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                  <path d="M16 12V4a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v8H6a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h2v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-6h2a1 1 0 0 0 1-1v-1a1 1 0 0 0-1-1h-2z"/>
                </svg>
              </button>
              <button
                className="action-btn archive"
                onClick={() => onToggleArchive(note.id)}
                title={note.isArchived ? 'Unarchive' : 'Archive'}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="21,8 21,21 3,21 3,8"></polyline>
                  <rect x="1" y="3" width="22" height="5"></rect>
                  <line x1="10" y1="12" x2="14" y2="12"></line>
                </svg>
              </button>
              <button
                className="action-btn trash"
                onClick={() => onMoveToTrash(note.id)}
                title="Move to Trash"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="3,6 5,6 21,6"></polyline>
                  <path d="m19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
                </svg>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default NoteCard
