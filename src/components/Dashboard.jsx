import React, { useState } from 'react'
import { generateMockData } from '../utils/mockData'
import ChartContainer from './ChartContainer'
import TimeFilter from './TimeFilter'
import MetricSelector from './MetricSelector'
import './Dashboard.css'

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('7d')
  const [selectedMetrics, setSelectedMetrics] = useState([
    'velocita',
    'consumo',
    'carico'
  ])

  const data = generateMockData(timeRange)

  const handleTimeRangeChange = (range) => {
    setTimeRange(range)
  }

  const handleMetricToggle = (metric) => {
    setSelectedMetrics((prev) =>
      prev.includes(metric)
        ? prev.filter((m) => m !== metric)
        : [...prev, metric]
    )
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>Dashboard Storica - Monitoraggio Prestazioni</h1>
        <p className="dashboard-subtitle">
          Analisi storica di velocità, consumo energetico e sollevamento carico
        </p>
      </header>

      <div className="dashboard-controls">
        <TimeFilter value={timeRange} onChange={handleTimeRangeChange} />
        <MetricSelector
          selectedMetrics={selectedMetrics}
          onToggle={handleMetricToggle}
        />
      </div>

      <div className="dashboard-charts">
        {selectedMetrics.includes('velocita') && (
          <ChartContainer
            title="Velocità (km/h)"
            data={data}
            dataKey="velocita"
            color="#8884d8"
            unit="km/h"
            type="line"
          />
        )}

        {selectedMetrics.includes('consumo') && (
          <ChartContainer
            title="Consumo Energetico (kWh)"
            data={data}
            dataKey="consumo"
            color="#82ca9d"
            unit="kWh"
            type="bar"
          />
        )}

        {selectedMetrics.includes('carico') && (
          <ChartContainer
            title="Sollevamento Carico - Massa (kg)"
            data={data}
            dataKey="carico"
            color="#ffc658"
            unit="kg"
            type="line"
          />
        )}
      </div>

      {selectedMetrics.length === 0 && (
        <div className="dashboard-empty">
          <p>Seleziona almeno una metrica per visualizzare i grafici</p>
        </div>
      )}
    </div>
  )
}

export default Dashboard

