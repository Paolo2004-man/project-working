import React from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import './ChartContainer.css'

const ChartContainer = ({
  title,
  data,
  dataKey,
  color,
  unit,
  type = 'line'
}) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const day = date.getDate()
    const month = date.getMonth() + 1
    const hours = date.getHours()
    const minutes = date.getMinutes()
    return `${day}/${month} ${hours}:${minutes.toString().padStart(2, '0')}`
  }

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="tooltip-label">{formatDate(label)}</p>
          <p className="tooltip-value" style={{ color: color }}>
            {`${payload[0].value.toFixed(2)} ${unit}`}
          </p>
        </div>
      )
    }
    return null
  }

  const ChartComponent = type === 'line' ? LineChart : BarChart
  const DataComponent = type === 'line' ? Line : Bar

  return (
    <div className="chart-container">
      <div className="chart-header">
        <h3 className="chart-title">{title}</h3>
      </div>
      <div className="chart-content">
        <ResponsiveContainer width="100%" height={300}>
          <ChartComponent data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis
              dataKey="timestamp"
              tickFormatter={formatDate}
              stroke="#666"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="#666"
              style={{ fontSize: '12px' }}
              label={{ value: unit, angle: -90, position: 'insideLeft' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <DataComponent
              type={type === 'line' ? 'monotone' : undefined}
              dataKey={dataKey}
              stroke={color}
              fill={color}
              name={title}
            />
          </ChartComponent>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default ChartContainer

