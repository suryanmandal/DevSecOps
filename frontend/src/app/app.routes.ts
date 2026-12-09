import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'overview' },
  {
    path: 'overview',
    title: 'Overview · ChargeOps',
    loadComponent: () => import('./pages/overview/overview').then((page) => page.OverviewPage),
  },
  {
    path: 'stations',
    title: 'Stations · ChargeOps',
    loadComponent: () => import('./pages/stations/stations').then((page) => page.StationsPage),
  },
  {
    path: 'incidents',
    title: 'Incidents · ChargeOps',
    loadComponent: () => import('./pages/incidents/incidents').then((page) => page.IncidentsPage),
  },
  { path: '**', redirectTo: 'overview' },
];
