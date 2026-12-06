import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';
import { SpecialOffers } from './special-offers/special-offers';
import { NotFound } from './not-found/not-found';
import { Navbar } from './navbar/navbar';
import { Footer } from './footer/footer';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmationPage } from './order-confirmation/order-confirmation';

@NgModule({
  declarations: [
    App,
    Home,
    Products,
    Categories,
    ProductDetails,
    SpecialOffers,
    NotFound,
    Navbar,
    Footer,
    Cart,
    Checkout,
    OrderConfirmationPage,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideHttpClient()
  ],
  bootstrap: [App],
})
export class AppModule {}
