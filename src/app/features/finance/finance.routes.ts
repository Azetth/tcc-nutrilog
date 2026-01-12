import { Routes } from '@angular/router';
import { FinanceDashboardComponent } from './pages/finance-dashboard/finance-dashboard.component';
import { PosComponent } from './pages/pos/pos.component';

export const FINANCE_ROUTES: Routes = [
    {
        path: '',
        component: FinanceDashboardComponent
    },
    {
        path: 'pos',
        component: PosComponent
    }
];
