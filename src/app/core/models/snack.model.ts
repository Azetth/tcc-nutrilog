export interface RecipeItem {
    ingredientId: string;
    quantity: number;
}

export interface Snack {
    id: string;
    name: string;
    description?: string;
    salePrice: number;
    recipe: RecipeItem[];
    imageUrl?: string;
}

export interface SnackDTO {
    name: string;
    description?: string;
    salePrice: number;
    recipe: RecipeItem[];
    imageUrl?: string;
}
