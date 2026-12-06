import { Product } from './product';

export interface CustomerDetails {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export interface OrderLine {
  product: Product;
  quantity: number;
  subtotal: number;
}

export interface OrderConfirmation {
  orderId: number;
  customer: CustomerDetails;
  products: OrderLine[];
  totalPrice: number;
}

export interface CartResponse {
  id: number;
  products: Array<{ id: number; quantity: number }>;
  total: number;
  discountedTotal: number;
  userId: number;
}
