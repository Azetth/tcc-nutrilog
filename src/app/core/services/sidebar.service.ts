import { Injectable, signal } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class SidebarService {
    readonly isCollapsed = signal<boolean>(false);

    toggle() {
        this.isCollapsed.update(value => !value);
    }

    setCollapsed(collapsed: boolean) {
        this.isCollapsed.set(collapsed);
    }
}
