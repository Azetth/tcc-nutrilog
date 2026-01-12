import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { InventoryService } from '../../../../core/services/inventory.service';
import { Unit } from '../../../../core/models/inventory.model';

@Component({
  selector: 'app-ingredient-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './ingredient-form.component.html',
  styleUrl: './ingredient-form.component.css'
})
export class IngredientFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private inventoryService = inject(InventoryService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  ingredientId: string | null = null;
  currentStock: number = 0;

  form = this.fb.group({
    name: ['', Validators.required],
    unit: ['kg' as Unit, Validators.required],
    minStockThreshold: [0, [Validators.required, Validators.min(0)]]
  });

  ngOnInit() {
    this.ingredientId = this.route.snapshot.paramMap.get('id');
    if (this.ingredientId) {
      const ingredient = this.inventoryService.getIngredientById(this.ingredientId);
      if (ingredient) {
        this.form.patchValue({
          name: ingredient.name,
          unit: ingredient.unit,
          minStockThreshold: ingredient.minStockThreshold
        });
        this.currentStock = ingredient.currentStock;
      } else {
        this.router.navigate(['/inventory']);
      }
    }
  }

  onSubmit() {
    if (this.form.valid && this.ingredientId) {
      this.inventoryService.updateIngredient(this.ingredientId, {
        name: this.form.value.name!,
        unit: this.form.value.unit as Unit,
        minStockThreshold: this.form.value.minStockThreshold!
      });
      this.router.navigate(['/inventory']);
    }
  }
}
