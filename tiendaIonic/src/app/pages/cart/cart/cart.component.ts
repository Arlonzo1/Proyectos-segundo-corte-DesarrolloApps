import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { CartService } from '../../../services/cart.service';

@Component({
  standalone: true,
  imports: [IonicModule, CommonModule],
  selector: 'app-cart',
  providers: [CartService],
  template: `
  <ion-header><ion-toolbar><ion-title>Carrito</ion-title></ion-toolbar></ion-header>
  <ion-content>
    <ion-list>
      <ion-item *ngFor="let item of cart">
        <ion-thumbnail slot="start"><img [src]="item.image"></ion-thumbnail>
        <ion-label>
          <h2>{{ item.title }}</h2>
          <p>\${{ item.price }}</p>
        </ion-label>
      </ion-item>
    </ion-list>
    <ion-button expand="full" color="danger" (click)="clear()">Vaciar carrito</ion-button>
  </ion-content>
  `
})
export class CartPage {
  cart: any[] = [];
  constructor(private cartService: CartService) {
    this.cart = this.cartService.getCart();
  }

  clear() {
    this.cartService.clearCart();
    this.cart = [];
  }
}
