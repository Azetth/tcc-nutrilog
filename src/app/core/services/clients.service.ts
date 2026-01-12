import { Injectable, signal } from '@angular/core';
import { Client, ClientDTO } from '../models/client.model';

@Injectable({
    providedIn: 'root'
})
export class ClientsService {
    readonly clients = signal<Client[]>([]);

    constructor() {
        // Mock Data
        this.clients.set([
            {
                id: '1',
                name: 'Ana Souza',
                phone: '11988887777',
                email: 'ana@example.com',
                address: 'Rua das Flores, 123',
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                name: 'Carlos Oliveira',
                phone: '11977776666',
                createdAt: new Date().toISOString()
            }
        ]);
    }

    addClient(dto: ClientDTO) {
        const newClient: Client = {
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
            ...dto
        };
        this.clients.update(list => [...list, newClient]);
    }

    updateClient(id: string, dto: ClientDTO) {
        this.clients.update(list =>
            list.map(c => c.id === id ? { ...c, ...dto } : c)
        );
    }

    deleteClient(id: string) {
        this.clients.update(list => list.filter(c => c.id !== id));
    }
}
