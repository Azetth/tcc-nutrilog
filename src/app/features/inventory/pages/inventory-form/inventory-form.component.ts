import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { InventoryService } from '../../../../core/services/inventory.service';

@Component({
  selector: 'app-inventory-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './inventory-form.component.html',
  styleUrl: './inventory-form.component.css'
})
export class InventoryFormComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  inventoryService = inject(InventoryService);

  form = this.fb.group({
    ingredientName: ['', Validators.required],
    unit: ['un', Validators.required], // Default to unit
    quantity: [0, [Validators.required, Validators.min(0.01)]],
    price: [0, [Validators.required, Validators.min(0)]],
    expiryDate: ['', Validators.required]
  });

  onSubmit() {
    if (this.form.valid) {
      this.inventoryService.addEntry({
        ingredientName: this.form.value.ingredientName!,
        unit: this.form.value.unit as any,
        quantity: this.form.value.quantity!,
        price: this.form.value.price!,
        expiryDate: new Date(this.form.value.expiryDate!).toISOString()
      });
      this.router.navigate(['/inventory']);
    }
  }
}
