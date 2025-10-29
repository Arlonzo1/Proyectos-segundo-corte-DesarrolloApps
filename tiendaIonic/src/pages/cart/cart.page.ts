import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { CartService } from '../../app/services/cart.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [IonicModule, CommonModule],
  selector: 'app-cart',
  template: `
  <ion-header><ion-toolbar><ion-title>Carrito</ion-title></ion-toolbar></ion-header>
  <ion-content class="ion-padding">
    <ion-list>
      <ion-item *ngFor="let item of cart">
        <ion-thumbnail slot="start"><img [src]="item.image"></ion-thumbnail>
        <ion-label>
          <h2>{{ item.title }}</h2>
          <p>\${{ item.price }} x {{ item.quantity }}</p>
        </ion-label>
        <ion-button color="danger" (click)="remove(item.id)">Eliminar</ion-button>
      </ion-item>
    </ion-list>

    <div *ngIf="cart.length === 0">Carrito vacío</div>

    <ion-button expand="full" color="primary" (click)="checkout()">Confirmar compra</ion-button>
    <ion-button expand="full" color="medium" (click)="clear()">Vaciar carrito</ion-button>
  </ion-content>
  `
})
export class CartPage {
  cart: any[] = [];
  constructor(private cartService: CartService, private router: Router) {
    this.load();
  }

  load() {
    this.cart = this.cartService.getCart();
  }

  remove(id: number) {
    this.cartService.removeFromCart(id);
    this.load();
  }

  clear() {
    this.cartService.clearCart();
    this.load();
  }

  checkout() {
    // simple confirmation flow; in real app, call backend or payment gateway
    alert('Compra confirmada. Gracias!');
    this.cartService.clearCart();
    this.load();
    this.router.navigateByUrl('/profile');
  }
}
