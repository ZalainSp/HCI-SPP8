import { defineStore } from 'pinia'
import { EN, ES } from '../data/i18n'
import { AREAS, ROADS } from '../data/areas'
import { SHELTERS } from '../data/shelters'
import { DATA, LABELS, RANGES, SOURCES } from '../data/floodData'
import { INITIAL_ALERTS } from '../data/alerts'
import { INITIAL_COUNCIL_POSTS } from '../data/council'

export const useAppStore = defineStore('app', {
  state: () => ({
    lang: 'en',
    area: 'Cotton Tree',
    search: '',
    source: 'Creek',
    range: 'Season',
    selectedPeak: null,
    selectedPin: null,
    readAlerts: [],
    report: { type: 'Water', severity: 'A lot', note: '' },
    reports: [],
    councilPosts: INITIAL_COUNCIL_POSTS.map((p) => ({ ...p })),
    alerts: INITIAL_ALERTS.map((a) => ({ ...a })),
  }),
  getters: {
    t: (s) => (s.lang === 'es' ? ES : EN),
    areas: () => AREAS,
    roads: () => ROADS,
    shelters: () => SHELTERS,
    sources: () => SOURCES,
    ranges: () => RANGES,
    data: () => DATA,
    labels: () => LABELS,
    currentArea: (s) => AREAS[s.area],
    filteredAreas() {
      const q = this.search.toLowerCase()
      return Object.keys(AREAS).filter((n) => n.toLowerCase().includes(q))
    },
    chartValues() {
      return DATA[this.source][this.range]
    },
    chartMax() {
      return Math.max(...this.chartValues)
    },
    verifiedCount: (s) => s.councilPosts.filter((p) => p.done).length,
  },
  actions: {
    toggleLang() {
      this.lang = this.lang === 'en' ? 'es' : 'en'
    },
    selectArea(name) {
      if (AREAS[name]) this.area = name
    },
    setSource(value) {
      this.source = value
      this.selectedPeak = null
    },
    setRange(value) {
      this.range = value
      this.selectedPeak = null
    },
    setReportField(key, value) {
      this.report[key] = value
    },
    sendReport() {
      const location = this.lang === 'es' ? 'Cerca de la tienda de Main Street' : 'Near Main Street shop'
      this.reports.push({ ...this.report, location })
      this.report = { type: 'Water', severity: 'A lot', note: '' }
    },
    markAlertRead(id) {
      if (!this.readAlerts.includes(id)) this.readAlerts.push(id)
    },
    toggleAlert(id) {
      const i = this.readAlerts.indexOf(id)
      if (i >= 0) this.readAlerts.splice(i, 1)
      else this.readAlerts.push(id)
    },
    confirmCouncilPost(id) {
      const post = this.councilPosts.find((p) => p.id === id)
      if (post) post.done = true
    },
  },
})
