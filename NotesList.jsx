import React from 'react'
import NoteCard from './NoteCard'
import './NotesList.css'

const NotesList = ({ 
  notes, 
  onNoteSelect, 
  onTogglePin, 
  onToggleArchive, 
  onMoveToTrash, 
  onRestoreFromTrash, 
  onDeletePermanently,
  activeFilter 
}) => {
  if (notes.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14,2 14,8 20,8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10,9 9,9 8,9"></polyline>
          </svg>
        </div>
        <h3>No notes found</h3>
        <p>
          {activeFilter === 'all' && "Create your first note to get started!"}
          {activeFilter === 'pinned' && "No pinned notes yet."}
          {activeFilter === 'archived' && "No archived notes."}
          {activeFilter === 'trash' && "Trash is empty."}
        </p>
      </div>
    )
  }

  return (
    <div className="notes-grid">
      {notes.map(note => (
        <NoteCard
          key={note.id}
          note={note}
          onSelect={onNoteSelect}
          onTogglePin={onTogglePin}
          onToggleArchive={onToggleArchive}
          onMoveToTrash={onMoveToTrash}
          onRestoreFromTrash={onRestoreFromTrash}
          onDeletePermanently={onDeletePermanently}
          activeFilter={activeFilter}
        />
      ))}
    </div>
  )
}

export default NotesList
