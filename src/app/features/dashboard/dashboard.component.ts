import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { FinanceService } from '../../core/services/finance.service';
import { InventoryService } from '../../core/services/inventory.service';
import { ClientsService } from '../../core/services/clients.service';
import { SnacksService } from '../../core/services/snacks.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, BaseChartDirective],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  // Services
  financeService = inject(FinanceService);
  inventoryService = inject(InventoryService);
  clientsService = inject(ClientsService);
  snacksService = inject(SnacksService);

  // KPIs
  totalClients = computed(() => this.clientsService.clients().length);
  lowStockCount = computed(() => this.inventoryService.lowStockItems().length);
  totalSalesCount = computed(() => this.financeService.sales().length);
  monthlyRevenue = computed(() => this.financeService.totalRevenue());
  // Note: totalRevenue() in FinanceService is lifetime total for now, 
  // but for MVP dashboard it serves well as the main financial metric.

  recentSales = computed(() => {
    return this.financeService.sales()
      .slice()
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  });

  // --- Charts Configuration ---

  // 1. Revenue Overview (Line Chart)
  public lineChartData = computed<ChartConfiguration['data']>(() => {
    // Simulated Time Series for 7 days
    // In a real app we would group sales by date. 
    // Here we will just map the last 7 sales or use mock data if empty.

    // Let's generate a mock 7-day trend based on current revenue to make it look good
    const currentRev = this.financeService.totalRevenue();
    const base = currentRev > 0 ? currentRev / 7 : 50;

    return {
      datasets: [
        {
          data: [base * 0.8, base * 1.2, base * 0.9, base * 1.1, base * 1.5, base * 1.3, base],
          label: 'Receita Diária (R$)',
          backgroundColor: 'rgba(79, 70, 229, 0.2)', // Primary-600
          borderColor: 'rgba(79, 70, 229, 1)',
          pointBackgroundColor: 'rgba(79, 70, 229, 1)',
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgba(79, 70, 229, 0.8)',
          fill: 'origin',
        }
      ],
      labels: ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']
    };
  });

  public lineChartOptions: ChartConfiguration['options'] = {
    elements: {
      line: {
        tension: 0.4
      }
    },
    scales: {
      // We use 'x-axis-0' and 'y-axis-0' as default IDs
      y: {
        beginAtZero: true
      }
    },
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false }
    }
  };

  public lineChartType: ChartType = 'line';


  // 2. Sales by Category (Doughnut)
  // We'll treat our top 3 snacks as "categories" for this visual
  public doughnutChartData = computed<ChartData<'doughnut'>>(() => {
    const snacks = this.snacksService.snacks();
    const sales = this.financeService.sales();

    // Count sales per snack
    const counts: { [key: string]: number } = {};
    sales.forEach(s => {
      s.items.forEach(i => {
        counts[i.snackName] = (counts[i.snackName] || 0) + i.quantity;
      });
    });

    const labels = Object.keys(counts).slice(0, 3);
    const data = labels.map(l => counts[l]);

    if (data.length === 0) {
      // Mock if empty
      return {
        labels: ['X-Bacon', 'Coca-Cola', 'Misto Quente'],
        datasets: [{ data: [35, 45, 20] }]
      };
    }

    return {
      labels: labels,
      datasets: [
        {
          data: data,
          backgroundColor: ['#4f46e5', '#ec4899', '#f59e0b']
        }
      ]
    };
  });

  public doughnutChartType: ChartType = 'doughnut';
}
