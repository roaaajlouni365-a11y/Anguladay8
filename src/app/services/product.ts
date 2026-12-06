import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Product } from '../models/product';

interface DummyProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  availabilityStatus?: string;
  discountPercentage: number;
  brand?: string;
  rating: number;
  stock: number;
  weight?: number;
  dimensions?: { width: number; height: number; depth: number };
  warrantyInformation?: string;
  shippingInformation?: string;
}

interface ProductResponse {
  products: DummyProduct[];
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);

  private apiUrl = 'https://dummyjson.com/products';

  private electronicsCategories = [
    'laptops',
    'smartphones',
    'tablets',
    'mobile-accessories',
    'mens-watches',
    'womens-watches',
    'sports-accessories'
  ];

  getProducts(): Observable<Product[]> {
    return this.http.get<ProductResponse>(`${this.apiUrl}?limit=0`).pipe(
      map(response => response.products
        .filter(product => this.electronicsCategories.includes(product.category))
        .map(product => this.toProduct(product)))
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<DummyProduct>(`${this.apiUrl}/${id}`).pipe(
      map(product => this.toProduct(product))
    );
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<ProductResponse>(`${this.apiUrl}/category/${category}`).pipe(
      map(response => response.products.map(product => this.toProduct(product)))
    );
  }

  getCategories() {
    return this.electronicsCategories;
  }

  private toProduct(product: DummyProduct): Product {
    return {
      id: product.id,
      name: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.thumbnail,
      isAvailable: product.stock > 0,
      discount: product.discountPercentage / 100,
      brand: product.brand || 'Not specified',
      rating: product.rating,
      stock: product.stock,
      weight: product.weight,
      dimensions: product.dimensions,
      warrantyInformation: product.warrantyInformation,
      shippingInformation: product.shippingInformation
    };
  }
}
