import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ClientsService } from '../../../../core/services/clients.service';

@Component({
  selector: 'app-client-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './client-form.component.html',
  styleUrl: './client-form.component.css'
})
export class ClientFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  clientsService = inject(ClientsService);

  clientId: string | null = null;

  form = this.fb.group({
    name: ['', Validators.required],
    phone: ['', Validators.required],
    email: ['', [Validators.email]],
    address: [''],
    notes: ['']
  });

  ngOnInit() {
    this.clientId = this.route.snapshot.paramMap.get('id');
    if (this.clientId) {
      const client = this.clientsService.clients().find(c => c.id === this.clientId);
      if (client) {
        this.form.patchValue({
          name: client.name,
          phone: client.phone,
          email: client.email,
          address: client.address,
          notes: client.notes
        });
      } else {
        this.router.navigate(['/clients']);
      }
    }
  }

  onSubmit() {
    if (this.form.valid) {
      const clientData = {
        name: this.form.value.name!,
        phone: this.form.value.phone!,
        email: this.form.value.email || undefined,
        address: this.form.value.address || undefined,
        notes: this.form.value.notes || undefined
      };

      if (this.clientId) {
        this.clientsService.updateClient(this.clientId, clientData);
      } else {
        this.clientsService.addClient(clientData);
      }
      this.router.navigate(['/clients']);
    }
  }
}
