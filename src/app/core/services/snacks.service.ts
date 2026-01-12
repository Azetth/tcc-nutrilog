import { Injectable, signal } from '@angular/core';
import { Snack, SnackDTO } from '../models/snack.model';

@Injectable({
    providedIn: 'root'
})
export class SnacksService {
    readonly snacks = signal<Snack[]>([]);

    constructor() {
        // Mock Data
        this.snacks.set([
            {
                id: '1',
                name: 'X-Bacon',
                description: 'Delicioso hambúrguer com bacon crocante',
                salePrice: 28.50,
                recipe: [], // In real app, would link to ingredients
                imageUrl: 'https://placehold.co/400x300/e2e8f0/1e293b?text=X-Bacon'
            },
            {
                id: '2',
                name: 'X-Salada',
                description: 'Clássico com alface e tomate frescos',
                salePrice: 22.00,
                recipe: [],
                imageUrl: 'https://placehold.co/400x300/e2e8f0/1e293b?text=X-Salada'
            }
        ]);
    }

    addSnack(dto: SnackDTO) {
        const newSnack: Snack = {
            id: crypto.randomUUID(),
            ...dto
        };
        this.snacks.update(list => [...list, newSnack]);
    }

    updateSnack(id: string, dto: SnackDTO) {
        this.snacks.update(list =>
            list.map(s => s.id === id ? { ...s, ...dto } : s)
        );
    }

    deleteSnack(id: string) {
        this.snacks.update(list => list.filter(s => s.id !== id));
    }

    getSnackById(id: string): Snack | undefined {
        return this.snacks().find(s => s.id === id);
    }
}
