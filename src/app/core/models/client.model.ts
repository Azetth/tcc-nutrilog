export interface Client {
    id: string;
    name: string;
    phone: string;
    email?: string;
    address?: string;
    notes?: string;
    createdAt: string; // ISO Date
}

export interface ClientDTO {
    name: string;
    phone: string;
    email?: string;
    address?: string;
    notes?: string;
}
