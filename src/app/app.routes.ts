import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
    {
        path: '',
        component: MainLayoutComponent,
        canActivate: [authGuard],
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            },
            {
                path: 'dashboard',
                loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent)
            },
            // Other routes will be lazy loaded here as features are implemented
            {
                path: 'inventory',
                loadChildren: () => import('./features/inventory/inventory.routes').then(m => m.INVENTORY_ROUTES)
            },
            {
                path: 'snacks',
                loadChildren: () => import('./features/snacks/snacks.routes').then(m => m.SNACKS_ROUTES)
            },
            {
                path: 'clients',
                loadChildren: () => import('./features/clients/clients.routes').then(m => m.CLIENTS_ROUTES)
            },
            {
                path: 'finance',
                loadChildren: () => import('./features/finance/finance.routes').then(m => m.FINANCE_ROUTES)
            },
            {
                path: 'intelligence',
                loadChildren: () => import('./features/intelligence/intelligence.routes').then(m => m.INTELLIGENCE_ROUTES)
            }
        ]
    },
    {
        path: 'auth',
        component: AuthLayoutComponent,
        loadChildren: () => import('./features/auth/auth.routes').then(m => m.AUTH_ROUTES)
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
