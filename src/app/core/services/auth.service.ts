import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
    id: string;
    name: string;
    email: string;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    // State
    private _currentUser = signal<User | null>(null);

    // Selectors
    readonly currentUser = this._currentUser.asReadonly();
    readonly isAuthenticated = computed(() => !!this._currentUser());

    constructor(private router: Router) {
        // Try to restore session
        const stored = localStorage.getItem('nutrilog_user');
        if (stored) {
            this._currentUser.set(JSON.parse(stored));
        }
    }

    login(email: string, password: string): boolean {
        // Mock validation
        // In a real app, this would be an HTTP request
        if (email && password) {
            const user: User = {
                id: '1',
                name: 'Administrador',
                email: email
            };

            this._currentUser.set(user);
            localStorage.setItem('nutrilog_user', JSON.stringify(user));
            return true;
        }
        return false;
    }

    register(name: string, email: string, password: string): boolean {
        if (name && email && password) {
            const user: User = {
                id: crypto.randomUUID(),
                name,
                email
            };

            this._currentUser.set(user);
            localStorage.setItem('nutrilog_user', JSON.stringify(user));
            return true;
        }
        return false;
    }

    logout() {
        this._currentUser.set(null);
        localStorage.removeItem('nutrilog_user');
        this.router.navigate(['/auth/login']);
    }
}
