import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../services/cart';
import { ProductService } from '../services/product';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {

  route = inject(ActivatedRoute);

  productService = inject(ProductService);

  cartService = inject(CartService);

  product: Product | null = null;

  loading = true;

  errorMessage = '';

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id < 1) {
      this.errorMessage = 'Product not found.';
      this.loading = false;
      return;
    }

    this.productService.getProductById(id).subscribe({
      next: product => {
        this.product = product;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Product could not be loaded.';
        this.loading = false;
      }
    });
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
