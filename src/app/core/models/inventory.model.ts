export type Unit = 'kg' | 'g' | 'l' | 'ml' | 'un';

export interface Ingredient {
    id: string;
    name: string;
    unit: Unit;
    currentStock: number;
    minStockThreshold: number;
}

export interface Batch {
    id: string;
    ingredientId: string;
    batchNumber: string;
    quantity: number;
    remainingQuantity: number;
    price: number;
    entryDate: string; // ISO Date string
    expiryDate: string; // ISO Date string
}

// DTO for adding a new entry
export interface StockEntry {
    ingredientName: string;
    unit: Unit;
    quantity: number;
    price: number;
    expiryDate: string;
}
