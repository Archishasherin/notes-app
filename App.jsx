import React, { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import NotesList from './components/NotesList'
import CreateNote from './components/CreateNote'
import NoteDetail from './components/NoteDetail'
import SearchBar from './components/SearchBar'
import FilterTabs from './components/FilterTabs'
import './App.css'

function App() {
  const [notes, setNotes] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedTag, setSelectedTag] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [selectedNote, setSelectedNote] = useState(null)

  useEffect(() => {
    const savedNotes = localStorage.getItem('notes')
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  const addNote = (noteData) => {
    const newNote = {
      id: Date.now(),
      ...noteData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      isPinned: false,
      isArchived: false,
      isTrashed: false
    }
    setNotes([newNote, ...notes])
    setShowCreateForm(false)
  }

  const updateNote = (id, updates) => {
    setNotes(notes.map(note => 
      note.id === id 
        ? { ...note, ...updates, updatedAt: new Date().toISOString() }
        : note
    ))
  }

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id))
  }

  const togglePin = (id) => {
    updateNote(id, { isPinned: !notes.find(n => n.id === id).isPinned })
  }

  const toggleArchive = (id) => {
    updateNote(id, { isArchived: !notes.find(n => n.id === id).isArchived })
  }

  const moveToTrash = (id) => {
    updateNote(id, { isTrashed: true })
  }

  const restoreFromTrash = (id) => {
    updateNote(id, { isTrashed: false })
  }

  const getFilteredNotes = () => {
    let filtered = notes

    // Filter by active tab
    switch (activeFilter) {
      case 'pinned':
        filtered = filtered.filter(note => note.isPinned && !note.isTrashed)
        break
      case 'archived':
        filtered = filtered.filter(note => note.isArchived && !note.isTrashed)
        break
      case 'trash':
        filtered = filtered.filter(note => note.isTrashed)
        break
      default:
        filtered = filtered.filter(note => !note.isTrashed && !note.isArchived)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(note =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by tag
    if (selectedTag) {
      filtered = filtered.filter(note =>
        note.tags && note.tags.includes(selectedTag)
      )
    }

    // Sort pinned notes first
    return filtered.sort((a, b) => {
      if (a.isPinned && !b.isPinned) return -1
      if (!a.isPinned && b.isPinned) return 1
      return new Date(b.updatedAt) - new Date(a.updatedAt)
    })
  }

  const getAllTags = () => {
    const tags = new Set()
    notes.forEach(note => {
      if (note.tags) {
        note.tags.forEach(tag => tags.add(tag))
      }
    })
    return Array.from(tags)
  }

  return (
    <div className="app">
      <Header />
      
      <main className="main-content">
        <div className="controls">
          <SearchBar 
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
          />
          
          <FilterTabs
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            notesCount={{
              all: notes.filter(n => !n.isTrashed && !n.isArchived).length,
              pinned: notes.filter(n => n.isPinned && !n.isTrashed).length,
              archived: notes.filter(n => n.isArchived && !n.isTrashed).length,
              trash: notes.filter(n => n.isTrashed).length
            }}
          />

          <div className="tag-filter">
            <select 
              value={selectedTag} 
              onChange={(e) => setSelectedTag(e.target.value)}
              className="tag-select"
            >
              <option value="">All Tags</option>
              {getAllTags().map(tag => (
                <option key={tag} value={tag}>{tag}</option>
              ))}
            </select>
          </div>

          <button 
            className="create-note-btn"
            onClick={() => setShowCreateForm(true)}
          >
            + Create Note
          </button>
        </div>

        <Routes>
          <Route path="/" element={
            <NotesList
              notes={getFilteredNotes()}
              onNoteSelect={setSelectedNote}
              onTogglePin={togglePin}
              onToggleArchive={toggleArchive}
              onMoveToTrash={moveToTrash}
              onRestoreFromTrash={restoreFromTrash}
              onDeletePermanently={deleteNote}
              activeFilter={activeFilter}
            />
          } />
          <Route path="/note/:id" element={
            <NoteDetail
              note={selectedNote}
              onUpdateNote={updateNote}
              onBack={() => setSelectedNote(null)}
            />
          } />
        </Routes>

        {showCreateForm && (
          <CreateNote
            onSave={addNote}
            onCancel={() => setShowCreateForm(false)}
          />
        )}

        {selectedNote && (
          <NoteDetail
            note={selectedNote}
            onUpdateNote={updateNote}
            onClose={() => setSelectedNote(null)}
          />
        )}
      </main>
    </div>
  )
}

export default App
