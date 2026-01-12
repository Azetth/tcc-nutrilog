export type PaymentMethod = 'cash' | 'credit' | 'debit' | 'pix';

export interface SaleItem {
    snackId: string;
    snackName: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

export interface Sale {
    id: string;
    clientId?: string;
    clientName?: string;
    items: SaleItem[];
    totalAmount: number;
    date: string; // ISO String
    paymentMethod: PaymentMethod;
}

export interface SaleDTO {
    clientId?: string;
    clientName?: string;
    items: SaleItem[];
    paymentMethod: PaymentMethod;
}
