export interface CreateCustomerRequest {
    name: string;
    phoneNumber: string;
}

export interface UpdateCustomerRequest {
    name?: string;
    phoneNumber?: string;
}