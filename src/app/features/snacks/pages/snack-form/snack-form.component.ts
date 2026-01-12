import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { SnacksService } from '../../../../core/services/snacks.service';
import { InventoryService } from '../../../../core/services/inventory.service';

@Component({
  selector: 'app-snack-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './snack-form.component.html',
  styleUrl: './snack-form.component.css'
})
export class SnackFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  snacksService = inject(SnacksService);
  inventoryService = inject(InventoryService);

  snackId: string | null = null;

  form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    salePrice: [0, [Validators.required, Validators.min(0)]],
    imageUrl: [''],
    recipe: this.fb.array([])
  });

  get recipe() {
    return this.form.get('recipe') as FormArray;
  }

  ngOnInit() {
    this.snackId = this.route.snapshot.paramMap.get('id');
    if (this.snackId) {
      const snack = this.snacksService.getSnackById(this.snackId);
      if (snack) {
        this.form.patchValue({
          name: snack.name,
          description: snack.description,
          salePrice: snack.salePrice,
          imageUrl: snack.imageUrl
        });

        // Populate Recipe
        if (snack.recipe) {
          snack.recipe.forEach(item => {
            const group = this.fb.group({
              ingredientId: [item.ingredientId, Validators.required],
              quantity: [item.quantity, [Validators.required, Validators.min(0.001)]]
            });
            this.recipe.push(group);
          });
        }
      } else {
        this.router.navigate(['/snacks']);
      }
    }
  }

  addIngredient() {
    const item = this.fb.group({
      ingredientId: ['', Validators.required],
      quantity: [0, [Validators.required, Validators.min(0.001)]]
    });
    this.recipe.push(item);
  }

  removeIngredient(index: number) {
    this.recipe.removeAt(index);
  }

  onSubmit() {
    if (this.form.valid) {
      const snackData = {
        name: this.form.value.name!,
        description: this.form.value.description || undefined,
        salePrice: this.form.value.salePrice!,
        imageUrl: this.form.value.imageUrl || undefined,
        recipe: this.form.value.recipe as any[]
      };

      if (this.snackId) {
        this.snacksService.updateSnack(this.snackId, snackData);
      } else {
        this.snacksService.addSnack(snackData);
      }
      this.router.navigate(['/snacks']);
    }
  }
}
