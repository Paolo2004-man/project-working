import React from 'react'
import './MetricSelector.css'

const MetricSelector = ({ selectedMetrics, onToggle }) => {
  const metrics = [
    { key: 'velocita', label: 'Velocità', icon: '⚡' },
    { key: 'consumo', label: 'Consumo', icon: '🔋' },
    { key: 'carico', label: 'Carico', icon: '📦' }
  ]

  return (
    <div className="metric-selector">
      <label className="metric-selector-label">Metriche da visualizzare:</label>
      <div className="metric-selector-buttons">
        {metrics.map((metric) => (
          <button
            key={metric.key}
            className={`metric-selector-button ${
              selectedMetrics.includes(metric.key) ? 'active' : ''
            }`}
            onClick={() => onToggle(metric.key)}
          >
            <span className="metric-icon">{metric.icon}</span>
            {metric.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default MetricSelector

