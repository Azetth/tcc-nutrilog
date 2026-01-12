import { Routes } from '@angular/router';
import { InventoryListComponent } from './pages/inventory-list/inventory-list.component';
import { InventoryFormComponent } from './pages/inventory-form/inventory-form.component';
import { IngredientFormComponent } from './pages/ingredient-form/ingredient-form.component';

export const INVENTORY_ROUTES: Routes = [
    {
        path: '',
        component: InventoryListComponent
    },
    {
        path: 'new',
        component: InventoryFormComponent
    },
    {
        path: 'edit/:id',
        component: IngredientFormComponent
    }
];
