import { Order, Customer, Restaurant } from "../../../generated/prisma";

type OrderWithRelations = Order & {
    customer: Customer;
    restaurant: Restaurant;
};

export interface OrderResponse {
    id: number;
    itemAmount: number;
    eta: string;            
    orderTime: Date;
    customerName: string;   
    restaurantName: string; 
}

export function toOrderResponse(order: OrderWithRelations): OrderResponse {
    return {
        id: order.id,
        itemAmount: order.itemAmount,
        eta: `${order.eta} mins`, 
        orderTime: order.orderTime,
        customerName: order.customer.name,
        restaurantName: order.restaurant.name,
    };
}

export function toOrderResponseList(orders: OrderWithRelations[]): OrderResponse[] {
    return orders.map(toOrderResponse);
}