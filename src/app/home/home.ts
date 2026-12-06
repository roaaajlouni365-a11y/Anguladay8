import { Component, inject } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  title = 'welcome to electroshop';
  description = 'Your favorite electronics store';

  productService = inject(ProductService);

  products: Product[] = [];

  totalProducts = 0;

  availableProducts = 0;

  discountedProducts = 0;

  loading = true;

  errorMessage = '';

  constructor() {
    this.productService.getProducts().subscribe({
      next: products => {
        this.products = products;
        this.totalProducts = products.length;
        this.availableProducts = products.filter(product => product.isAvailable).length;
        this.discountedProducts = products.filter(product => product.discount > 0).length;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Products could not be loaded. Please try again.';
        this.loading = false;
      }
    });
  }
}
