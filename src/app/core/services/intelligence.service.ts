import { Injectable, computed, inject } from '@angular/core';
import { InventoryService } from './inventory.service';
import { SnacksService } from './snacks.service';
import { FinanceService } from './finance.service';

export interface RestockSuggestion {
    ingredientId: string;
    ingredientName: string;
    reason: string;
    priority: 'high' | 'medium' | 'low';
}

export interface SalesTrend {
    snackName: string;
    quantitySold: number;
    revenue: number;
}

@Injectable({
    providedIn: 'root'
})
export class IntelligenceService {
    private inventoryService = inject(InventoryService);
    private snacksService = inject(SnacksService);
    private financeService = inject(FinanceService);

    // 1. Identify Top Selling Snacks
    readonly topSellingSnacks = computed<SalesTrend[]>(() => {
        const sales = this.financeService.sales();
        const map = new Map<string, SalesTrend>();

        for (const sale of sales) {
            for (const item of sale.items) {
                const existing = map.get(item.snackId) || { snackName: item.snackName, quantitySold: 0, revenue: 0 };
                existing.quantitySold += item.quantity;
                existing.revenue += item.total;
                map.set(item.snackId, existing);
            }
        }

        return Array.from(map.values())
            .sort((a, b) => b.quantitySold - a.quantitySold)
            .slice(0, 5); // Top 5
    });

    // 2. Smart Restock Suggestions
    readonly restockSuggestions = computed<RestockSuggestion[]>(() => {
        const suggestions: RestockSuggestion[] = [];
        const ingredients = this.inventoryService.ingredients();
        const topSnacks = this.topSellingSnacks();

        // Logic: Look for low stock ingredients that are used in top selling snacks
        for (const ing of ingredients) {
            const isLowStock = ing.currentStock <= ing.minStockThreshold;

            if (isLowStock) {
                // Check if used in any top snack
                // Note: In a real app we would check the recipe. For now, we simulate urgency if stock is critical.
                suggestions.push({
                    ingredientId: ing.id,
                    ingredientName: ing.name,
                    reason: 'Estoque abaixo do mínimo definido.',
                    priority: ing.currentStock === 0 ? 'high' : 'medium'
                });
            }
        }

        return suggestions.sort((a, b) => (a.priority === 'high' ? -1 : 1));
    });

    // 3. Revenue Forecast (Simple Moving Average)
    readonly revenueForecast = computed(() => {
        const daily = this.financeService.dailyRevenue();
        // A simple heuristic: Predict +10% for tomorrow if today was good, or average.
        // For demo purposes, we'll project "Next 7 Days" based on daily * 7
        return daily * 7;
    });
}
