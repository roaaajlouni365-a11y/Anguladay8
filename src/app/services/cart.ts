import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Product } from '../models/product';
import { CartResponse, CustomerDetails, OrderConfirmation, OrderLine } from '../models/order';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private http = inject(HttpClient);

  items: CartItem[] = [];

  lastOrder: OrderConfirmation | null = null;

  addToCart(product: Product) {
    if (!product.isAvailable) {
      return;
    }

    const item = this.items.find(cartItem => cartItem.product.id === product.id);

    if (item) {
      if (item.quantity < product.stock) {
        item.quantity++;
      }
    } else {
      this.items.push({ product, quantity: 1 });
    }
  }

  updateQuantity(productId: number, quantity: number) {
    const item = this.items.find(cartItem => cartItem.product.id === productId);

    if (item) {
      item.quantity = Math.max(1, Math.min(quantity, item.product.stock));
    }
  }

  removeFromCart(productId: number) {
    this.items = this.items.filter(item => item.product.id !== productId);
  }

  getCartCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getItemPrice(product: Product) {
    return product.price * (1 - product.discount);
  }

  getItemSubtotal(item: CartItem) {
    return this.getItemPrice(item.product) * item.quantity;
  }

  getGrandTotal() {
    return this.items.reduce((total, item) => total + this.getItemSubtotal(item), 0);
  }

  submitOrder(customer: CustomerDetails): Observable<CartResponse> {
    const orderLines: OrderLine[] = this.items.map(item => ({
      product: item.product,
      quantity: item.quantity,
      subtotal: this.getItemSubtotal(item)
    }));

    const totalPrice = this.getGrandTotal();

    const request = {
      userId: 1,
      products: this.items.map(item => ({
        id: item.product.id,
        quantity: item.quantity
      })),
      customer,
      totalPrice
    };

    return this.http.post<CartResponse>('https://dummyjson.com/carts/add', request).pipe(
      tap(response => {
        this.lastOrder = {
          orderId: response.id,
          customer,
          products: orderLines,
          totalPrice
        };
        this.items = [];
      })
    );
  }
}
