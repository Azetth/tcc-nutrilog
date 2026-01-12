import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SnacksService } from '../../../../core/services/snacks.service';
import { ClientsService } from '../../../../core/services/clients.service';
import { FinanceService } from '../../../../core/services/finance.service';
import { Snack } from '../../../../core/models/snack.model';
import { SaleItem, PaymentMethod } from '../../../../core/models/finance.model';

@Component({
  selector: 'app-pos',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './pos.component.html',
  styleUrl: './pos.component.css'
})
export class PosComponent {
  private router = inject(Router);
  snacksService = inject(SnacksService);
  clientsService = inject(ClientsService);
  financeService = inject(FinanceService);

  // State
  cart = signal<SaleItem[]>([]);
  selectedClientId = signal<string>('');
  paymentMethod = signal<PaymentMethod>('cash');
  searchTerm = signal<string>('');

  // Computed
  filteredSnacks = computed(() => {
    const term = this.searchTerm().toLowerCase();
    return this.snacksService.snacks().filter(s =>
      s.name.toLowerCase().includes(term)
    );
  });

  cartTotal = computed(() =>
    this.cart().reduce((acc, item) => acc + item.total, 0)
  );

  addToCart(snack: Snack) {
    this.cart.update(items => {
      const existing = items.find(i => i.snackId === snack.id);
      if (existing) {
        return items.map(i => i.snackId === snack.id
          ? { ...i, quantity: i.quantity + 1, total: (i.quantity + 1) * i.unitPrice }
          : i
        );
      }
      return [...items, {
        snackId: snack.id,
        snackName: snack.name,
        quantity: 1,
        unitPrice: snack.salePrice,
        total: snack.salePrice
      }];
    });
  }

  removeFromCart(snackId: string) {
    this.cart.update(items => items.filter(i => i.snackId !== snackId));
  }

  updateQuantity(snackId: string, delta: number) {
    this.cart.update(items => {
      return items.map(i => {
        if (i.snackId === snackId) {
          const newQty = Math.max(1, i.quantity + delta);
          return { ...i, quantity: newQty, total: newQty * i.unitPrice };
        }
        return i;
      });
    });
  }

  finishSale() {
    if (this.cart().length === 0) return;

    const client = this.clientsService.clients().find(c => c.id === this.selectedClientId());

    this.financeService.registerSale({
      items: this.cart(),
      paymentMethod: this.paymentMethod(),
      clientId: client?.id,
      clientName: client?.name
    });

    this.router.navigate(['/finance']);
  }
}
