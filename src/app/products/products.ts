import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart';
import { ProductService } from '../services/product';
import { Product } from '../models/product';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {

  productService = inject(ProductService);

  cartService = inject(CartService);

  products: Product[] = [];

  loading = true;

  errorMessage = '';

  constructor() {
    this.productService.getProducts().subscribe({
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

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
