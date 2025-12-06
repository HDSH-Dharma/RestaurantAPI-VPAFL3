export interface CreateRestaurantRequest {
    name: string;
    description: string;
    isOpen?: boolean;
}

export interface UpdateRestaurantRequest {
    name?: string;
    description?: string;
    isOpen?: boolean;
}