import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CustomerDetails } from '../models/order';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {

  cartService = inject(CartService);

  router = inject(Router);

  customer: CustomerDetails = {
    name: '',
    email: '',
    phone: '',
    address: ''
  };

  submitting = false;

  errorMessage = '';

  submitOrder() {
    if (this.cartService.items.length === 0 || this.submitting) {
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    this.cartService.submitOrder(this.customer).subscribe({
      next: () => {
        this.router.navigate(['/order-confirmation']);
      },
      error: () => {
        this.errorMessage = 'The order could not be submitted. Please try again.';
        this.submitting = false;
      }
    });
  }
}
