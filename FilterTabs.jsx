import React from 'react'
import './FilterTabs.css'

const FilterTabs = ({ activeFilter, onFilterChange, notesCount }) => {
  const tabs = [
    { id: 'all', label: 'All Notes', count: notesCount.all },
    { id: 'pinned', label: 'Pinned', count: notesCount.pinned },
    { id: 'archived', label: 'Archived', count: notesCount.archived },
    { id: 'trash', label: 'Trash', count: notesCount.trash }
  ]

  return (
    <div className="filter-tabs">
      {tabs.map(tab => (
        <button
          key={tab.id}
          className={`filter-tab ${activeFilter === tab.id ? 'active' : ''}`}
          onClick={() => onFilterChange(tab.id)}
        >
          {tab.label}
          <span className="count">{tab.count}</span>
        </button>
      ))}
    </div>
  )
}

export default FilterTabs
