import { Component, OnInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { CartService } from '../../app/services/cart.service';
import { RouterModule } from '@angular/router';

@Component({
  standalone: true,
  imports: [IonicModule, CommonModule, HttpClientModule, RouterModule],
  selector: 'app-products',
  template: `
  <ion-header>
    <ion-toolbar>
      <ion-title>Productos</ion-title>
      <ion-buttons slot="end">
        <ion-button routerLink="/cart">Carrito</ion-button>
        <ion-button routerLink="/profile">Perfil</ion-button>
      </ion-buttons>
    </ion-toolbar>
  </ion-header>
  <ion-content class="ion-padding">
    <ion-list>
      <ion-item *ngFor="let p of products">
        <ion-thumbnail slot="start"><img [src]="p.image" /></ion-thumbnail>
        <ion-label>
          <h2>{{ p.title }}</h2>
          <p>{{ p.category }}</p>
          <p>\${{ p.price }}</p>
        </ion-label>
        <ion-button (click)="addToCart(p)">Agregar</ion-button>
      </ion-item>
    </ion-list>
  </ion-content>
  `
})
export class ProductsPage implements OnInit {
  products: any[] = [];
  constructor(private http: HttpClient, private cartService: CartService) {}

  ngOnInit() {
    this.http.get<any[]>('https://fakestoreapi.com/products')
      .subscribe(data => this.products = data, err => {
        console.error(err);
        alert('Error cargando productos. Ver consola.');
      });
  }

  addToCart(product: any) {
    this.cartService.addToCart(product);
    alert('Producto agregado al carrito');
  }
}
