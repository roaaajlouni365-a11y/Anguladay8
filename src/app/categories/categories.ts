import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {

  productService = inject(ProductService);

  categories = this.productService.getCategories();

  selectedCategory = '';

  products: Product[] = [];

  loading = false;

  errorMessage = '';

  constructor() {
    if (this.categories.length > 0) {
      this.selectCategory(this.categories[0]);
    }
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
    this.loading = true;
    this.errorMessage = '';

    this.productService.getProductsByCategory(category).subscribe({
      next: products => {
        this.products = products;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Products in this category could not be loaded.';
        this.loading = false;
      }
    });
  }
}
