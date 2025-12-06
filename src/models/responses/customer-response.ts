import { Customer } from "../../../generated/prisma"
export interface CustomerResponse {
    id: number;
    name: string;
    phoneNumber: string;
}

export function toCustomerResponse(customer: Customer): CustomerResponse {
    return {
        id: customer.id,
        name: customer.name,
        phoneNumber: customer.phoneNumber,
    };
}

export function toCustomerResponseList(customers: Customer[]): CustomerResponse[] {
    return customers.map(toCustomerResponse);
}