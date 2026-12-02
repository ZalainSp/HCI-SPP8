import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'home', component: () => import('../views/HomeView.vue'), meta: { nav: 'home' } },
  { path: '/choose-area', name: 'choose-area', component: () => import('../views/ChooseAreaView.vue'), meta: { back: '/' } },
  { path: '/what-to-do', name: 'what-to-do', component: () => import('../views/WhatToDoView.vue'), meta: { back: '/' } },
  { path: '/shelters', name: 'shelters', component: () => import('../views/SheltersView.vue'), meta: { back: '/' } },
  { path: '/route', name: 'route', component: () => import('../views/RouteView.vue'), meta: { back: '/' } },
  { path: '/report', name: 'report', component: () => import('../views/ReportTypeView.vue'), meta: { back: '/route' } },
  { path: '/report/details', name: 'report-details', component: () => import('../views/ReportDetailsView.vue'), meta: { back: '/report' } },
  { path: '/report/saved', name: 'report-saved', component: () => import('../views/ReportSavedView.vue'), meta: { hideNav: true } },
  { path: '/past', name: 'past', component: () => import('../views/PastFloodsView.vue'), meta: { nav: 'past' } },
  { path: '/past/peak/:index', name: 'past-peak', component: () => import('../views/PeakDetailView.vue'), meta: { back: '/past' } },
  { path: '/past/summary', name: 'past-summary', component: () => import('../views/PlanningSummaryView.vue'), meta: { back: '/past' } },
  { path: '/map', name: 'map', component: () => import('../views/HazardMapView.vue'), meta: { nav: 'map' } },
  { path: '/alerts', name: 'alerts', component: () => import('../views/AlertsView.vue'), meta: { nav: 'alerts' } },
  { path: '/council', name: 'council', component: () => import('../views/CouncilView.vue'), meta: { back: '/' } },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  },
})

export default router
