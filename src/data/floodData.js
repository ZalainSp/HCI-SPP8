export const SOURCES = ['Creek', 'River', 'Road']
export const RANGES = ['Now', 'Last 24h', 'Season']
export const DATA = {
  Creek: { Now: [0.4, 0.5, 0.6, 0.9], 'Last 24h': [0.3, 0.4, 0.5, 0.7, 0.9, 1.1, 1.0, 0.8], Season: [0.5, 0.8, 0.7, 1.1, 0.9, 2.1] },
  River: { Now: [0.6, 0.6, 0.8, 1.0], 'Last 24h': [0.5, 0.6, 0.7, 0.9, 1.0, 1.2, 1.1, 0.9], Season: [0.6, 0.7, 0.9, 1.0, 1.2, 1.8] },
  Road: { Now: [0.1, 0.2, 0.3, 0.4], 'Last 24h': [0.1, 0.1, 0.2, 0.3, 0.4, 0.5, 0.4, 0.3], Season: [0.2, 0.3, 0.3, 0.5, 0.6, 1.3] },
}
export const LABELS = {
  Now: ['6am', '9am', '12pm', '3pm'],
  'Last 24h': ['12a', '3a', '6a', '9a', '12p', '3p', '6p', '9p'],
  Season: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'],
}
