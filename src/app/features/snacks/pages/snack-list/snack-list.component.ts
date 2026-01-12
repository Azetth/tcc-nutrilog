import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SnacksService } from '../../../../core/services/snacks.service';

@Component({
  selector: 'app-snack-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './snack-list.component.html',
  styleUrl: './snack-list.component.css'
})
export class SnackListComponent {
  snacksService = inject(SnacksService);
}
