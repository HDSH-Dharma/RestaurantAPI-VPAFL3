export interface CreateOrderRequest {
    customerId: number;
    restaurantId: number;
    itemAmount: number;
}

export interface OrderFilterRequest {
    customerId?: number;
    restaurantId?: number;
}