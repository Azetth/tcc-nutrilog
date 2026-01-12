import { Routes } from '@angular/router';
import { SnackListComponent } from './pages/snack-list/snack-list.component';
import { SnackFormComponent } from './pages/snack-form/snack-form.component';

export const SNACKS_ROUTES: Routes = [
    {
        path: '',
        component: SnackListComponent
    },
    {
        path: 'new',
        component: SnackFormComponent
    },
    {
        path: 'edit/:id',
        component: SnackFormComponent
    }
];
