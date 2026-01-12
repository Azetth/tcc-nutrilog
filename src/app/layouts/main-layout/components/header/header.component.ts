import { Component, inject } from '@angular/core';
import { SidebarService } from '../../../../core/services/sidebar.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  sidebarService = inject(SidebarService);
}
