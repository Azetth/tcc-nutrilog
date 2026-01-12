import { Injectable, signal, computed } from '@angular/core';
import { Sale, SaleDTO } from '../models/finance.model';

@Injectable({
    providedIn: 'root'
})
export class FinanceService {
    readonly sales = signal<Sale[]>([]);

    readonly totalRevenue = computed(() =>
        this.sales().reduce((acc, sale) => acc + sale.totalAmount, 0)
    );

    readonly dailyRevenue = computed(() => {
        const today = new Date().toISOString().split('T')[0];
        return this.sales()
            .filter(s => s.date.startsWith(today))
            .reduce((acc, sale) => acc + sale.totalAmount, 0);
    });

    registerSale(dto: SaleDTO) {
        const totalAmount = dto.items.reduce((acc, item) => acc + item.total, 0);

        const newSale: Sale = {
            id: crypto.randomUUID(),
            date: new Date().toISOString(),
            totalAmount,
            ...dto
        };

        this.sales.update(list => [newSale, ...list]);
    }
}
