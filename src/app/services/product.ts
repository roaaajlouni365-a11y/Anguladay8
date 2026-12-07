import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Product, ProductUpdate } from '../models/product';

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

interface DeleteProductResponse {
  id: number;
  isDeleted: boolean;
  deletedOn: string;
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

  private localProductChanges = new Map<number, Product>();

  private deletedProductIds = new Set<number>();

  getProducts(): Observable<Product[]> {
    return this.http.get<ProductResponse>(`${this.apiUrl}?limit=0`).pipe(
      map(response => response.products
        .filter(product => this.electronicsCategories.includes(product.category))
        .map(product => this.applyLocalChanges(this.toProduct(product)))
        .filter(product => !this.deletedProductIds.has(product.id)))
    );
  }

  getAllProducts(): Observable<Product[]> {
    return this.http.get<ProductResponse>(`${this.apiUrl}?limit=0`).pipe(
      map(response => response.products
        .map(product => this.applyLocalChanges(this.toProduct(product)))
        .filter(product => !this.deletedProductIds.has(product.id)))
    );
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<DummyProduct>(`${this.apiUrl}/${id}`).pipe(
      map(product => this.applyLocalChanges(this.toProduct(product)))
    );
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<ProductResponse>(`${this.apiUrl}/category/${category}`).pipe(
      map(response => response.products
        .map(product => this.applyLocalChanges(this.toProduct(product)))
        .filter(product => !this.deletedProductIds.has(product.id)))
    );
  }

  updateProduct(id: number, changes: ProductUpdate, currentProduct: Product): Observable<Product> {
    const updatedFields = {
      title: changes.name,
      description: changes.description,
      price: changes.price,
      brand: changes.brand,
      category: changes.category,
      stock: changes.stock,
      discountPercentage: changes.discountPercentage,
      thumbnail: changes.image
    };

    return this.http.put<Partial<DummyProduct>>(`${this.apiUrl}/${id}`, updatedFields).pipe(
      map(response => {
        const stock = response.stock ?? changes.stock;
        const product: Product = {
          ...currentProduct,
          id,
          name: response.title ?? changes.name,
          description: response.description ?? changes.description,
          price: response.price ?? changes.price,
          brand: response.brand ?? changes.brand,
          category: response.category ?? changes.category,
          stock,
          isAvailable: stock > 0,
          discount: (response.discountPercentage ?? changes.discountPercentage) / 100,
          image: response.thumbnail ?? changes.image
        };

        this.deletedProductIds.delete(id);
        this.localProductChanges.set(id, product);
        return product;
      })
    );
  }

  deleteProduct(id: number): Observable<DeleteProductResponse> {
    return this.http.delete<DeleteProductResponse>(`${this.apiUrl}/${id}`).pipe(
      map(response => {
        this.localProductChanges.delete(id);
        this.deletedProductIds.add(id);
        return response;
      })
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

  private applyLocalChanges(product: Product): Product {
    return this.localProductChanges.get(product.id) ?? product;
  }
}
