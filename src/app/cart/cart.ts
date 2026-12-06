import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart {

  cartService = inject(CartService);

  get items() {
    return this.cartService.items;
  }

  changeQuantity(productId: number, quantity: number) {
    this.cartService.updateQuantity(productId, Number(quantity));
  }

  removeFromCart(productId: number) {
    this.cartService.removeFromCart(productId);
  }
}
