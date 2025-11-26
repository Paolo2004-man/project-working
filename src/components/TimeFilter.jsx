import React from 'react'
import './TimeFilter.css'

const TimeFilter = ({ value, onChange }) => {
  const options = [
    { value: '1d', label: 'Ultime 24 ore' },
    { value: '7d', label: 'Ultimi 7 giorni' },
    { value: '30d', label: 'Ultimi 30 giorni' },
    { value: '90d', label: 'Ultimi 90 giorni' },
    { value: '1y', label: 'Ultimo anno' }
  ]

  return (
    <div className="time-filter">
      <label className="time-filter-label">Intervallo temporale:</label>
      <div className="time-filter-buttons">
        {options.map((option) => (
          <button
            key={option.value}
            className={`time-filter-button ${
              value === option.value ? 'active' : ''
            }`}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TimeFilter

