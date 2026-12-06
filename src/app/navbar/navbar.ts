import { Component, inject } from '@angular/core';
import { CartService } from '../services/cart';

@Component({
  selector: 'app-navbar',
  standalone: false,
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {

  cartService = inject(CartService);

  get cartCount() {
    return this.cartService.getCartCount();
  }
}
