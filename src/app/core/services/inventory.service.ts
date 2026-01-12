import { Injectable, signal, computed } from '@angular/core';
import { Batch, Ingredient, StockEntry } from '../models/inventory.model';

@Injectable({
    providedIn: 'root'
})
export class InventoryService {
    // State
    readonly ingredients = signal<Ingredient[]>([]);
    readonly batches = signal<Batch[]>([]);

    // Computed
    readonly lowStockItems = computed(() =>
        this.ingredients().filter(i => i.currentStock <= i.minStockThreshold)
    );

    readonly expiringBatches = computed(() => {
        const today = new Date();
        const thresholdDate = new Date();
        thresholdDate.setDate(today.getDate() + 7); // 7 days threshold

        return this.batches().filter(b => {
            const expiry = new Date(b.expiryDate);
            return expiry <= thresholdDate && b.remainingQuantity > 0;
        });
    });

    constructor() {
        // Mock Data for demonstration
        this.ingredients.set([
            { id: '1', name: 'Leite', unit: 'l', currentStock: 20, minStockThreshold: 10 },
            { id: '2', name: 'Farinha', unit: 'kg', currentStock: 5, minStockThreshold: 10 }
        ]);
    }

    addEntry(entry: StockEntry) {
        const currentIngredients = this.ingredients();
        let ingredient = currentIngredients.find(i => i.name.toLowerCase() === entry.ingredientName.toLowerCase());

        if (!ingredient) {
            // Create new ingredient if not exists
            ingredient = {
                id: crypto.randomUUID(),
                name: entry.ingredientName,
                unit: entry.unit,
                currentStock: 0,
                minStockThreshold: 10 // Default threshold
            };
            this.ingredients.update(list => [...list, ingredient!]);
        }

        // Create Batch
        const batch: Batch = {
            id: crypto.randomUUID(),
            ingredientId: ingredient.id,
            batchNumber: this.generateBatchNumber(entry.ingredientName),
            quantity: entry.quantity,
            remainingQuantity: entry.quantity,
            price: entry.price,
            entryDate: new Date().toISOString(),
            expiryDate: entry.expiryDate
        };

        this.batches.update(list => [...list, batch]);

        // Update Stock
        this.updateIngredientStock(ingredient.id, entry.quantity);
    }

    private updateIngredientStock(ingredientId: string, quantityToAdd: number) {
        this.ingredients.update(list =>
            list.map(i => {
                if (i.id === ingredientId) {
                    return { ...i, currentStock: i.currentStock + quantityToAdd };
                }
                return i;
            })
        );
    }

    private generateBatchNumber(name: string): string {
        const date = new Date();
        const prefix = name.substring(0, 3).toUpperCase();
        const timestamp = date.getTime().toString().substring(8);
        return `${prefix}-${timestamp}`;
    }
    updateIngredient(id: string, updates: Partial<Ingredient>) {
        this.ingredients.update(list =>
            list.map(i => i.id === id ? { ...i, ...updates } : i)
        );
    }

    getIngredientById(id: string): Ingredient | undefined {
        return this.ingredients().find(i => i.id === id);
    }
}
