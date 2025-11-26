export const generateMockData = (timeRange) => {
  const now = new Date()
  const data = []
  let points = 0
  let interval = 0

  switch (timeRange) {
    case '1d':
      points = 24
      interval = 60 * 60 * 1000
      break
    case '7d':
      points = 84
      interval = 2 * 60 * 60 * 1000
      break
    case '30d':
      points = 60
      interval = 12 * 60 * 60 * 1000
      break
    case '90d':
      points = 90
      interval = 24 * 60 * 60 * 1000
      break
    case '1y':
      points = 52
      interval = 7 * 24 * 60 * 60 * 1000
      break
    default:
      points = 84
      interval = 2 * 60 * 60 * 1000
  }

  for (let i = points; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * interval)
    
    const baseVelocita = 50
    const baseConsumo = 15
    const baseCarico = 500

    const randomFactor = () => (Math.random() - 0.5) * 0.3

    const velocita = baseVelocita + baseVelocita * randomFactor() + Math.sin(i / 10) * 10
    const consumo = baseConsumo + baseConsumo * randomFactor() + Math.cos(i / 8) * 3
    const carico = baseCarico + baseCarico * randomFactor() + Math.sin(i / 12) * 100

    data.push({
      timestamp: timestamp.toISOString(),
      velocita: Math.max(0, Math.round(velocita * 10) / 10),
      consumo: Math.max(0, Math.round(consumo * 10) / 10),
      carico: Math.max(0, Math.round(carico))
    })
  }

  return data
}

