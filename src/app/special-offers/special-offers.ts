import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css',
})
export class SpecialOffers {

  productService = inject(ProductService);

  offers: Product[] = [];

  loading = true;

  errorMessage = '';

  constructor() {
    this.productService.getProducts().subscribe({
      next: products => {
        this.offers = products.filter(product => product.discount > 0);
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Special offers could not be loaded.';
        this.loading = false;
      }
    });
  }
}
