import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: 'dashboard',
    loadChildren: () =>
      import('./components/dashboard/dashboard.routes').then(
        (m) => m.DASHBOARD_ROUTES
      ),
  },
  {
    path: 'transacoes',
    loadComponent: () =>
      import('./components/transacoes/transacoes.component').then(
        (m) => m.TransacoesComponent
      ),
  },
  {
    path: 'relatorios',
    loadComponent: () =>
      import('./components/relatorios/relatorios.component').then(
        (m) => m.RelatoriosComponent
      ),
  },

  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
