# Dashboard Storica - Monitoraggio Prestazioni

Dashboard React per la visualizzazione storica di dati di monitoraggio tramite grafici interattivi.

## Caratteristiche

- Visualizzazione storica di:
  - Velocità (km/h)
  - Consumo energetico (kWh)
  - Sollevamento carico - Massa (kg)

- Grafici temporali:
  - Grafici a linee per velocità e carico
  - Grafici a barre per consumo energetico

- Filtri temporali:
  - Ultime 24 ore
  - Ultimi 7 giorni
  - Ultimi 30 giorni
  - Ultimi 90 giorni
  - Ultimo anno

- Selezione metriche:
  - Possibilità di attivare/disattivare singole metriche
  - Visualizzazione multipla di grafici

## Installazione

```bash
npm install
```

## Avvio

```bash
npm run dev
```

Il progetto sarà disponibile su `http://localhost:5173`

## Build

```bash
npm run build
```

## Tecnologie Utilizzate

- React 18
- Recharts (per i grafici)
- Vite (build tool)
- CSS puro per lo styling

## Struttura Progetto

```
src/
  components/
    Dashboard.jsx          # Componente principale
    ChartContainer.jsx    # Container per i grafici
    TimeFilter.jsx        # Filtro temporale
    MetricSelector.jsx    # Selettore metriche
  utils/
    mockData.js           # Generatore dati mock
  App.jsx
  main.jsx
```

