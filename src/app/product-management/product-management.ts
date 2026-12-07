import { Component, inject } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
  styleUrl: './product-management.css',
})
export class ProductManagement {

  productService = inject(ProductService);

  products: Product[] = [];

  loading = true;

  errorMessage = '';

  successMessage = '';

  productToDeleteId: number | null = null;

  deletingId: number | null = null;

  constructor() {
    this.loadProducts();
  }

  loadProducts() {
    this.loading = true;
    this.errorMessage = '';

    this.productService.getAllProducts().subscribe({
      next: products => {
        this.products = products;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Products could not be loaded. Please try again.';
        this.loading = false;
      }
    });
  }

  askToDelete(product: Product) {
    this.productToDeleteId = product.id;
    this.successMessage = '';
  }

  cancelDelete() {
    this.productToDeleteId = null;
  }

  deleteProduct(product: Product) {
    this.deletingId = product.id;
    this.errorMessage = '';

    this.productService.deleteProduct(product.id).subscribe({
      next: () => {
        this.products = this.products.filter(item => item.id !== product.id);
        this.productToDeleteId = null;
        this.deletingId = null;
        this.successMessage = `${product.name} was removed from the list.`;
      },
      error: () => {
        this.errorMessage = 'The product could not be deleted. Please try again.';
        this.deletingId = null;
      }
    });
  }
}
