import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: '',
    loadComponent: () =>
      import('./layout/main-layout/main-layout.component').then(m => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
      },
      {
        path: 'account',
        loadComponent: () =>
          import('./features/account/account.component').then(m => m.AccountComponent),
      },
      {
        path: 'pix',
        loadComponent: () =>
          import('./features/pix/pix.component').then(m => m.PixComponent),
      },
      {
        path: 'card',
        loadComponent: () =>
          import('./features/card/card.component').then(m => m.CardComponent),
      },
      {
        path: 'payment',
        loadComponent: () =>
          import('./features/payment/payment.component').then(m => m.PaymentComponent),
      },
      {
        path: 'investment',
        loadComponent: () =>
          import('./features/investment/investment.component').then(m => m.InvestmentComponent),
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/profile/profile.component').then(m => m.ProfileComponent),
      },
    ],
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./features/auth/auth.routes').then(m => m.authRoutes),
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
