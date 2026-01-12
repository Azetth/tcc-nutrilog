import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IntelligenceService } from '../../../../core/services/intelligence.service';

@Component({
  selector: 'app-intelligence-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './intelligence-dashboard.component.html',
  styleUrl: './intelligence-dashboard.component.css'
})
export class IntelligenceDashboardComponent {
  intelligenceService = inject(IntelligenceService);
}
