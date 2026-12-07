import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product, ProductUpdate } from '../models/product';
import { ProductService } from '../services/product';

@Component({
  selector: 'app-product-edit',
  standalone: false,
  templateUrl: './product-edit.html',
  styleUrl: './product-edit.css',
})
export class ProductEdit {

  route = inject(ActivatedRoute);

  productService = inject(ProductService);

  product: Product | null = null;

  discountPercentage = 0;

  loading = true;

  saving = false;

  errorMessage = '';

  successMessage = '';

  constructor() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    if (!Number.isInteger(id) || id < 1) {
      this.errorMessage = 'Product not found.';
      this.loading = false;
      return;
    }

    this.productService.getProductById(id).subscribe({
      next: product => {
        this.product = { ...product };
        this.discountPercentage = product.discount * 100;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Product information could not be loaded.';
        this.loading = false;
      }
    });
  }

  updateProduct() {
    if (!this.product || this.saving) {
      return;
    }

    const changes: ProductUpdate = {
      name: this.product.name,
      description: this.product.description,
      price: this.product.price,
      brand: this.product.brand,
      category: this.product.category,
      stock: this.product.stock,
      discountPercentage: this.discountPercentage,
      image: this.product.image
    };

    this.saving = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.productService.updateProduct(this.product.id, changes, this.product).subscribe({
      next: product => {
        this.product = product;
        this.discountPercentage = product.discount * 100;
        this.successMessage = 'Product updated successfully.';
        this.saving = false;
      },
      error: () => {
        this.errorMessage = 'The product could not be updated. Please try again.';
        this.saving = false;
      }
    });
  }
}
