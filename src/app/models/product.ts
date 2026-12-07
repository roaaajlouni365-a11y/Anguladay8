export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isAvailable: boolean;
  discount: number;
  brand: string;
  rating: number;
  stock: number;
  weight?: number;
  dimensions?: {
    width: number;
    height: number;
    depth: number;
  };
  warrantyInformation?: string;
  shippingInformation?: string;
}

export interface ProductUpdate {
  name: string;
  description: string;
  price: number;
  brand: string;
  category: string;
  stock: number;
  discountPercentage: number;
  image: string;
}
